import socket, base64, subprocess, time, http.server, socketserver, threading

TARGET = ("192.168.0.10", 80)
AUTH = "Basic " + base64.b64encode(b"admin:admin").decode()

def fetch_from_ps(method, path, headers_dict, body=b""):
    s = socket.create_connection(TARGET, timeout=120)
    req_lines = [f"{method} {path} HTTP/1.0"]
    has_auth = False
    for k, v in headers_dict.items():
        kl = k.lower()
        if kl in ("host", "connection", "proxy-connection", "accept-encoding"):
            continue
        if kl == "authorization":
            has_auth = True
        req_lines.append(f"{k}: {v}")
    if not has_auth:
        req_lines.append(f"Authorization: {AUTH}")
    req_lines.append("Host: 192.168.0.10")
    req_lines.append("Connection: close")
    req = ("\r\n".join(req_lines) + "\r\n\r\n").encode("latin1") + body
    s.sendall(req)
    chunks = []
    while True:
        d = s.recv(4096)
        if not d:
            break
        chunks.append(d)
    s.close()
    raw = b"".join(chunks)
    sep_idx = -1
    sep_len = 0
    for sep in (b"\r\n\r\n", b"\n\n", b"\r\n\n"):
        i = raw.find(sep)
        if i != -1 and (sep_idx == -1 or i < sep_idx):
            sep_idx = i
            sep_len = len(sep)
    if sep_idx == -1:
        return 200, "OK", [], raw
    hdr_raw = raw[:sep_idx].decode("latin1", errors="replace")
    resp_body = raw[sep_idx + sep_len:]
    lines = hdr_raw.splitlines()
    status_line = lines[0] if lines else "HTTP/1.0 200 OK"
    parts = status_line.split(" ", 2)
    code = int(parts[1]) if len(parts) > 1 and parts[1].isdigit() else 200
    reason = parts[2] if len(parts) > 2 else "OK"
    out_headers = []
    for l in lines[1:]:
        if ":" in l:
            k, v = l.split(":", 1)
            if k.strip().lower() == "content-length":
                continue
            out_headers.append((k.strip(), v.strip()))
    out_headers.append(("Content-Length", str(len(resp_body))))
    return code, reason, out_headers, resp_body

class ProxyHandler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        code, reason, hdrs, body = fetch_from_ps("GET", self.path, self.headers)
        self.send_response(code, reason)
        for k, v in hdrs:
            self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)
    def do_POST(self):
        length = int(self.headers.get("Content-Length", 0))
        req_body = self.rfile.read(length) if length else b""
        code, reason, hdrs, body = fetch_from_ps("POST", self.path, self.headers, req_body)
        self.send_response(code, reason)
        for k, v in hdrs:
            self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)
    def log_message(self, fmt, *args):
        print("PROXY:", fmt % args)

class ReusableTCPServer(socketserver.ThreadingTCPServer):
    allow_reuse_address = True

if __name__ == "__main__":
    import sys
    if len(sys.argv) > 1 and sys.argv[1] == "--test":
        httpd = ReusableTCPServer(("127.0.0.1", 18011), ProxyHandler)
        t = threading.Thread(target=httpd.serve_forever, daemon=True)
        t.start()
        chrome = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
        r = subprocess.run([chrome, "--headless", "--disable-gpu", "--virtual-time-budget=3000", "--dump-dom", "http://127.0.0.1:18011/SYSTEM.HTM"], capture_output=True, text=True, timeout=15)
        print("PROXY CHROME RC:", r.returncode, "LEN:", len(r.stdout))
        print(r.stdout[:2000])
        httpd.shutdown()
    else:
        httpd = ReusableTCPServer(("127.0.0.1", 18010), ProxyHandler)
        print("Proxy listening on http://127.0.0.1:18010")
        httpd.serve_forever()

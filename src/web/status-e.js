tabindex = 0;
textindex = 0;
var iIndex = 0;
tabArray=['USB Print Server &bull; FW 0028 Mod','Status','Setup','Misc','Restart','System','Printer','TCP/IP','NetWare','AppleTalk','SNMP','SMB',''];

headArray[iIndex++] = "<BR>This page displays the general system information of the print server.<BR>";
headArray[iIndex++] = "<BR>This page displays the information of the printer connected to the USB port.<BR>Note: Host-based printers without bidirectional TCP/IP status (e.g., HP P1102w) may not report all fields.";
headArray[iIndex++] = "<BR>This page displays the current TCP/IP settings of the print server.<BR>";
headArray[iIndex++] = "<BR>This page displays the current NetWare settings of the print server.<BR>";
headArray[iIndex++] = "<BR>This page displays the current AppleTalk settings of the print server.<BR>";
headArray[iIndex++] = "<BR>This page displays the current SNMP settings of the print server.<BR>";
headArray[iIndex++] = "<BR>This page displays SMB printer sharing settings (requires SMBv1 client on Windows 10/11).<BR>";
iIndex = 0;

textArray0[iIndex++]="System Information";
textArray0[iIndex++]="Print Server Name:";
textArray0[iIndex++]="System Contact:";
textArray0[iIndex++]="System Location:";
textArray0[iIndex++]="System Up Time:";
textArray0[iIndex++]="Firmware Version:";
textArray0[iIndex++]="MAC Address:";
textArray0[iIndex++]="E-mail Alert:";
textArray0[iIndex++]="Disabled";
textArray0[iIndex++]="Enabled";
textArray0[iIndex++]="Print Jobs";
textArray0[iIndex++]="Job";
textArray0[iIndex++]="User";
textArray0[iIndex++]="Elapsed Time";
textArray0[iIndex++]="Protocol";
textArray0[iIndex++]="Port";
textArray0[iIndex++]="Status";
textArray0[iIndex++]="Bytes Printed";
textArray0[iIndex++]="View Job Log";
iIndex = 0;

textArray1[iIndex++]="Printer Information";
textArray1[iIndex++]="Manufacturer";
textArray1[iIndex++]="Model Number";
textArray1[iIndex++]="Printing Language Supported";
textArray1[iIndex++]="Current Status";
textArray1[iIndex++]="Waiting for job";
textArray1[iIndex++]="Paper Out";
textArray1[iIndex++]="Offline";
textArray1[iIndex++]="Printing";
iIndex = 0;

textArray2[iIndex++]="General Settings";
textArray2[iIndex++]="Print Server Name:";
textArray2[iIndex++]="Polling Time:";
textArray2[iIndex++]="seconds";
textArray2[iIndex++]="NetWare NDS Settings";
textArray2[iIndex++]="Use NDS Mode:";
textArray2[iIndex++]="Disabled";
textArray2[iIndex++]="Enabled";
textArray2[iIndex++]="Name of the NDS Tree:";
textArray2[iIndex++]="Name of the NDS Context:";
textArray2[iIndex++]="Current Status:";
textArray2[iIndex++]="Disconnected";
textArray2[iIndex++]="Connected";
textArray2[iIndex++]="NetWare Bindery Settings";
textArray2[iIndex++]="Use Bindery Mode:";
textArray2[iIndex++]="Disabled";
textArray2[iIndex++]="Enabled";
textArray2[iIndex++]="Name of the File Server:";
textArray2[iIndex++]="Current Status:";
textArray2[iIndex++]="Disconnected";
textArray2[iIndex++]="Connected";
iIndex = 0;

textArray3[iIndex++]="TCP/IP Settings";
textArray3[iIndex++]="Use DHCP/BOOTP:";
textArray3[iIndex++]="IP Address:";
textArray3[iIndex++]="Subnet Mask:";
textArray3[iIndex++]="Gateway:";
textArray3[iIndex++]="Rendezvous Settings";
textArray3[iIndex++]="Rendezvous Settings:";
textArray3[iIndex++]="Service Name:";
iIndex = 0;

textArray4[iIndex++]="AppleTalk Settings";
textArray4[iIndex++]="AppleTalk:";
textArray4[iIndex++]="Printer Information";
textArray4[iIndex++]="Port Name:";
textArray4[iIndex++]="Printer Type:";
textArray4[iIndex++]="Data Format:";
iIndex = 0;

textArray5[iIndex++]="SNMP Community Settings";
textArray5[iIndex++]="SNMP Community 1 :";
textArray5[iIndex++]="Read-Only";
textArray5[iIndex++]="Read-Write";
textArray5[iIndex++]="SNMP Community 2 :";
textArray5[iIndex++]="Read-Only";
textArray5[iIndex++]="Read-Write";
textArray5[iIndex++]="SNMP Trap Settings";
textArray5[iIndex++]="Send SNMP Traps :";
textArray5[iIndex++]="Disabled";
textArray5[iIndex++]="Enabled";
textArray5[iIndex++]="Use Authentication Traps :";
textArray5[iIndex++]="Disabled";
textArray5[iIndex++]="Enabled";
textArray5[iIndex++]="Trap Address 1 :";
textArray5[iIndex++]="Trap Address 2 :";
iIndex = 0;

textArray6[iIndex++]='<input type=button value=" Refresh " onClick="window.location.reload()">';
textArray6[iIndex++]="Print Jobs";
textArray6[iIndex++]="Job";
textArray6[iIndex++]="User";
textArray6[iIndex++]="Elapsed Time";
textArray6[iIndex++]="Protocol";
textArray6[iIndex++]="Port";
textArray6[iIndex++]="Status";
textArray6[iIndex++]="Bytes Printed";
textArray6[iIndex++]='<input type=button value=" Close " onClick="window.close()">';
iIndex = 0;

textArray7[iIndex++]="Workgroup";
textArray7[iIndex++]="Name:";
textArray7[iIndex++]="Shared Name";
textArray7[iIndex++]="Printer:";
iIndex = 0;

function CharacterEncoding()
{
	document.write('<META HTTP-EQUIV="CONTENT-TYPE" CONTENT="TEXT/HTML; charset=iso-8859-1">');
}

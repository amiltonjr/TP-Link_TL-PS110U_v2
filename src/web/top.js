function getLang()
{
	var m = document.cookie.match(/(?:^|;\s*)psLang=(en|pt)/);
	return m ? m[1] : 'en';
}

function setLang(lang)
{
	document.cookie = "psLang=" + lang + "; path=/; max-age=31536000";
	location.reload();
	return false;
}

function ShowWinTab()
{
	document.write(getLang() === 'pt' ? 'Configurar no Windows' : 'Windows Setup');
}

function ShowTopBlock()
{
	var l = getLang();
	var enCls = (l === 'en') ? 'lang-btn active' : 'lang-btn';
	var ptCls = (l === 'pt') ? 'lang-btn active' : 'lang-btn';
	document.write('<div class="ps-banner">');
	document.write('<span class="ps-badge">TP-LINK</span>');
	document.write('<span class="ps-model">TL-PS110U v2</span>');
	document.write('<span class="ps-tag">');
	showtab(tabindex++);
	document.write('</span>');
	document.write('<div class="lang-sw" title="Language / Idioma">');
	document.write('<a href="#" onclick="return setLang(\'en\')" class="' + enCls + '">EN-US</a>');
	document.write('<a href="#" onclick="return setLang(\'pt\')" class="' + ptCls + '">PT-BR</a>');
	document.write('</div></div><br>');
}

function Showblank()
{
	document.write('<TR>');
	document.write('<TD><IMG WIDTH=2 HEIGHT="1" SRC="images/blank.gif"></TD>');
	document.write('<TD><IMG WIDTH="6" HEIGHT="1" SRC="images/blank.gif"></TD>');
	document.write('<TD><IMG WIDTH=3 HEIGHT="1" SRC="images/blank.gif"></TD>');
	document.write('<TD><IMG WIDTH="540" HEIGHT="1" SRC="images/blank.gif"></TD>');
	document.write('<TD><IMG WIDTH="1" HEIGHT="1" SRC="images/blank.gif"></TD>');
	document.write('<TD><IMG WIDTH=8 HEIGHT="1" SRC="images/blank.gif"></TD>');
	document.write('<TD><IMG WIDTH=2 HEIGHT="1" SRC="images/blank.gif"></TD>');
	document.write('</TR>');
}

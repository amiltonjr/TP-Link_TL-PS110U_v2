tabindex = 0;
textindex = 0;
var iIndex = 0;
tabArray=['USB Print Server &bull; FW 0028 Mod','Status','Setup','Misc','Restart','Factory Default','Firmware Upgrade','Export/Import CFG','Restart'];

headArray[iIndex++] ="<br>This page allows you to upgrade the firmware of the print server.<br>Note: Do not power off the unit or unplug Ethernet while flashing.";
headArray[iIndex++] ="<br>Export current configuration as CFG.bin, or import a saved configuration.";
headArray[iIndex++] ="<br>Click Export to save current configuration.";
headArray[iIndex++] ="<br>Select a CFG.bin file and click Import to restore settings.";
iIndex = 0;

textArray1[iIndex++] = "Click <b>OK</b> to reload all factory default settings.<BR><FONT CLASS=F1 COLOR=#FF3300><B>Warning! All current settings will be erased.</B></FONT>";
textArray1[iIndex++] = "Load default, excluding TCP/IP settings. (Recommended)";
textArray1[iIndex++] = "You can still connect with the current IP address after restart.";
textArray1[iIndex++] = '<input type=button value="&nbsp;&nbsp;OK&nbsp;&nbsp;" onClick="';
textArray1[iIndex++] = "window.location='DRESTART.HTM'";
textArray1[iIndex++] = '">';
iIndex = 0;

textArray2[iIndex++]="Firmware Upgrade";
textArray2[iIndex++]="Select Firmware File (.bin):";
textArray2[iIndex++]='<input type=button value="Firmware Upgrade" onClick="return WebUpgrade()">';
iIndex = 0;

textArray21[iIndex++]="Export current configuration as file (CFG.bin)";
textArray21[iIndex++]='<input type=button value="Export" onClick="return ExportCFG()">';
textArray21[iIndex++]="Import previous configuration from file (CFG.bin)";
textArray21[iIndex++]="Select a file:";
textArray21[iIndex++]='<input type=button name=temp1 value="Import" onClick="return ImportCFG()">';
iIndex = 0;

textArray3[iIndex++]="This page allows you to restart the print server.<br>";
textArray3[iIndex++]="<FONT CLASS=F1 COLOR=#FF3300><B>Restart The Print Server</B></FONT><br><br>Do you want to save settings and restart now?<br><br>";
textArray3[iIndex++]='<input type=button value="&nbsp;&nbsp;OK&nbsp;&nbsp;" onClick="window.location=';
textArray3[iIndex++]="'RESTART.HTM'";
textArray3[iIndex++]='">';
iIndex = 0;

textArray4[iIndex++] = "Restarting...";
textArray4[iIndex++] = "Please wait while the print server restarts.";
iIndex = 0;

textArray5[iIndex++] = "Upgrade completed successfully!";
textArray5[iIndex++] = "The print server will restart automatically, please wait a few moments.";
iIndex = 0;

textArray51[iIndex++] = "Configuration imported successfully!";
textArray51[iIndex++] = "The print server will restart automatically, please wait a few moments.";
iIndex = 0;

textArray6[iIndex++] = "Loading Factory Defaults...";
textArray6[iIndex++] = "The print server will restart automatically.<BR><BR>You will be redirected to the Status page shortly.";
iIndex = 0;

function CharacterEncoding()
{
	document.write('<META HTTP-EQUIV="CONTENT-TYPE" CONTENT="TEXT/HTML; charset=iso-8859-1">');
}

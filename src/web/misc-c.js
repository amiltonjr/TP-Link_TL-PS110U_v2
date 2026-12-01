tabindex = 0;
textindex = 0;
var iIndex = 0;
tabArray=['Servidor de Impress&atilde;o USB &bull; FW 0028 Mod','Status','Configura&ccedil;&atilde;o','Ferramentas','Reiniciar','Padr&atilde;o de F&aacute;brica','Atualizar Firmware','Backup CFG','Reiniciar'];

headArray[iIndex++] ="<br>Atualize a firmware do servidor de impress&atilde;o.<br>Aten&ccedil;&atilde;o: n&atilde;o desligue o equipamento nem remova o cabo de rede durante a grava&ccedil;&atilde;o.";
headArray[iIndex++] ="<br>Exporte ou restaure as configura&ccedil;&otilde;es atuais em arquivo (CFG.bin).";
headArray[iIndex++] ="<br>Para exportar as configura&ccedil;&otilde;es atuais, clique em Exportar.";
headArray[iIndex++] ="<br>Para restaurar uma configura&ccedil;&atilde;o salva, selecione o arquivo CFG.bin e clique em Importar.";
iIndex = 0;

textArray1[iIndex++] = "Clique em <b>OK</b> para restaurar todas as configura&ccedil;&otilde;es de f&aacute;brica.<BR><FONT CLASS=F1 COLOR=#FF3300><B>Aten&ccedil;&atilde;o! Todas as configura&ccedil;&otilde;es atuais ser&atilde;o apagadas.</B></FONT>";
textArray1[iIndex++] = "Restaurar padr&atilde;o mantendo configura&ccedil;&otilde;es TCP/IP. (Recomendado)";
textArray1[iIndex++] = "Voc&ecirc; continuar&aacute; acessando o servidor pelo IP atual ap&oacute;s reiniciar.";
textArray1[iIndex++] = '<input type=button value="&nbsp;&nbsp;OK&nbsp;&nbsp;" onClick="';
textArray1[iIndex++] = "window.location='DRESTART.HTM'";
textArray1[iIndex++] = '">';
iIndex = 0;

textArray2[iIndex++]="Atualiza&ccedil;&atilde;o de Firmware";
textArray2[iIndex++]="Selecione o arquivo de firmware (.bin):";
textArray2[iIndex++]='<input type=button value="Atualizar Firmware" onClick="return WebUpgrade()">';
iIndex = 0;

textArray21[iIndex++]="Exportar configura&ccedil;&atilde;o atual (CFG.bin)";
textArray21[iIndex++]='<input type=button value="Exportar" onClick="return ExportCFG()">';
textArray21[iIndex++]="Importar configura&ccedil;&atilde;o salva (CFG.bin)";
textArray21[iIndex++]="Selecione o arquivo:";
textArray21[iIndex++]='<input type=button name=temp1 value="Importar" onClick="return ImportCFG()">';
iIndex = 0;

textArray3[iIndex++]="Esta p&aacute;gina permite reiniciar o servidor de impress&atilde;o.<br>";
textArray3[iIndex++]="<FONT CLASS=F1 COLOR=#FF3300><B>Reiniciar Servidor de Impress&atilde;o</B></FONT><br><br>Deseja salvar as configura&ccedil;&otilde;es e reiniciar agora?<br><br>";
textArray3[iIndex++]='<input type=button value="&nbsp;&nbsp;OK&nbsp;&nbsp;" onClick="window.location=';
textArray3[iIndex++]="'RESTART.HTM'";
textArray3[iIndex++]='">';
iIndex = 0;

textArray4[iIndex++] = "Reiniciando...";
textArray4[iIndex++] = "Aguarde enquanto o servidor de impress&atilde;o reinicia.";
iIndex = 0;

textArray5[iIndex++] = "Atualiza&ccedil;&atilde;o conclu&iacute;da com sucesso!";
textArray5[iIndex++] = "O servidor de impress&atilde;o ser&aacute; reiniciado automaticamente, aguarde alguns instantes.";
iIndex = 0;

textArray51[iIndex++] = "Configura&ccedil;&atilde;o importada com sucesso!";
textArray51[iIndex++] = "O servidor de impress&atilde;o ser&aacute; reiniciado automaticamente, aguarde alguns instantes.";
iIndex = 0;

textArray6[iIndex++] = "Restaurando padr&otilde;es de f&aacute;brica...";
textArray6[iIndex++] = "O servidor ser&aacute; reiniciado automaticamente.<BR><BR>Voc&ecirc; ser&aacute; redirecionado para a p&aacute;gina de Status em instantes.";
iIndex = 0;

function CharacterEncoding()
{
	document.write('<META HTTP-EQUIV="CONTENT-TYPE" CONTENT="TEXT/HTML; charset=iso-8859-1">');
}

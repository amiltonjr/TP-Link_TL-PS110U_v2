tabindex = 0;
textindex = 0;
var iIndex = 0;
tabArray=['Servidor de Impress&atilde;o USB &bull; FW 0028 Mod','Status','Configura&ccedil;&atilde;o','Ferramentas','Reiniciar','Sistema','Impressora','TCP/IP','NetWare','AppleTalk','SNMP','SMB',''];

headArray[iIndex++] = "<BR>Esta p&aacute;gina exibe as informa&ccedil;&otilde;es gerais do sistema do servidor de impress&atilde;o.<BR>";
headArray[iIndex++] = "<BR>Esta p&aacute;gina exibe as informa&ccedil;&otilde;es da impressora conectada na porta USB.<BR>Nota: impressoras sem retorno bidirecional (como HP P1102w via TCP/IP) podem n&atilde;o exibir todos os campos.";
headArray[iIndex++] = "<BR>Esta p&aacute;gina exibe as configura&ccedil;&otilde;es TCP/IP atuais do servidor de impress&atilde;o.<BR>";
headArray[iIndex++] = "<BR>Esta p&aacute;gina exibe as configura&ccedil;&otilde;es atuais de NetWare.<BR>";
headArray[iIndex++] = "<BR>Esta p&aacute;gina exibe as configura&ccedil;&otilde;es atuais de AppleTalk.<BR>";
headArray[iIndex++] = "<BR>Esta p&aacute;gina exibe as configura&ccedil;&otilde;es atuais de SNMP.<BR>";
headArray[iIndex++] = "<BR>Esta p&aacute;gina exibe o compartilhamento SMB (requer cliente SMBv1 ativo no Windows 10/11).<BR>";
iIndex = 0;

textArray0[iIndex++]="Informa&ccedil;&otilde;es do Sistema";
textArray0[iIndex++]="Nome do Servidor:";
textArray0[iIndex++]="Contato do Sistema:";
textArray0[iIndex++]="Localiza&ccedil;&atilde;o:";
textArray0[iIndex++]="Tempo Ligado (Uptime):";
textArray0[iIndex++]="Vers&atilde;o do Firmware:";
textArray0[iIndex++]="Endere&ccedil;o MAC:";
textArray0[iIndex++]="Alerta por E-mail:";
textArray0[iIndex++]="Desativado";
textArray0[iIndex++]="Ativado";
textArray0[iIndex++]="Trabalhos de Impress&atilde;o";
textArray0[iIndex++]="Trabalho";
textArray0[iIndex++]="Usu&aacute;rio";
textArray0[iIndex++]="Tempo Decorrido";
textArray0[iIndex++]="Protocolo";
textArray0[iIndex++]="Porta";
textArray0[iIndex++]="Status";
textArray0[iIndex++]="Bytes Impressos";
textArray0[iIndex++]="Ver Hist&oacute;rico de Trabalhos";
iIndex = 0;

textArray1[iIndex++]="Informa&ccedil;&otilde;es da Impressora";
textArray1[iIndex++]="Fabricante";
textArray1[iIndex++]="Modelo";
textArray1[iIndex++]="Linguagem Suportada";
textArray1[iIndex++]="Status Atual";
textArray1[iIndex++]="Aguardando trabalho";
textArray1[iIndex++]="Sem papel";
textArray1[iIndex++]="Offline";
textArray1[iIndex++]="Imprimindo";
iIndex = 0;

textArray2[iIndex++]="Configura&ccedil;&otilde;es Gerais";
textArray2[iIndex++]="Nome do Servidor:";
textArray2[iIndex++]="Intervalo de Consulta:";
textArray2[iIndex++]="segundos";
textArray2[iIndex++]="Configura&ccedil;&otilde;es NetWare NDS";
textArray2[iIndex++]="Modo NDS:";
textArray2[iIndex++]="Desativado";
textArray2[iIndex++]="Ativado";
textArray2[iIndex++]="Nome da &Aacute;rvore NDS:";
textArray2[iIndex++]="Contexto NDS:";
textArray2[iIndex++]="Status Atual:";
textArray2[iIndex++]="Desconectado";
textArray2[iIndex++]="Conectado";
textArray2[iIndex++]="Configura&ccedil;&otilde;es NetWare Bindery";
textArray2[iIndex++]="Modo Bindery:";
textArray2[iIndex++]="Desativado";
textArray2[iIndex++]="Ativado";
textArray2[iIndex++]="Servidor de Arquivos:";
textArray2[iIndex++]="Status Atual:";
textArray2[iIndex++]="Desconectado";
textArray2[iIndex++]="Conectado";
iIndex = 0;

textArray3[iIndex++]="Configura&ccedil;&otilde;es TCP/IP";
textArray3[iIndex++]="Usar DHCP/BOOTP:";
textArray3[iIndex++]="Endere&ccedil;o IP:";
textArray3[iIndex++]="M&aacute;scara de Sub-rede:";
textArray3[iIndex++]="Gateway:";
textArray3[iIndex++]="Rendezvous";
textArray3[iIndex++]="Rendezvous:";
textArray3[iIndex++]="Nome do Servi&ccedil;o:";
iIndex = 0;

textArray4[iIndex++]="Configura&ccedil;&otilde;es AppleTalk";
textArray4[iIndex++]="AppleTalk:";
textArray4[iIndex++]="Informa&ccedil;&otilde;es da Impressora";
textArray4[iIndex++]="Nome da Porta:";
textArray4[iIndex++]="Tipo de Impressora:";
textArray4[iIndex++]="Formato de Dados:";
iIndex = 0;

textArray5[iIndex++]="Comunidades SNMP";
textArray5[iIndex++]="Comunidade SNMP 1 :";
textArray5[iIndex++]="Somente Leitura";
textArray5[iIndex++]="Leitura e Escrita";
textArray5[iIndex++]="Comunidade SNMP 2 :";
textArray5[iIndex++]="Somente Leitura";
textArray5[iIndex++]="Leitura e Escrita";
textArray5[iIndex++]="Traps SNMP";
textArray5[iIndex++]="Enviar Traps SNMP :";
textArray5[iIndex++]="Desativado";
textArray5[iIndex++]="Ativado";
textArray5[iIndex++]="Traps de Autentica&ccedil;&atilde;o :";
textArray5[iIndex++]="Desativado";
textArray5[iIndex++]="Ativado";
textArray5[iIndex++]="Endere&ccedil;o Trap 1 :";
textArray5[iIndex++]="Endere&ccedil;o Trap 2 :";
iIndex = 0;

textArray6[iIndex++]='<input type=button value=" Atualizar " onClick="window.location.reload()">';
textArray6[iIndex++]="Trabalhos de Impress&atilde;o";
textArray6[iIndex++]="Trabalho";
textArray6[iIndex++]="Usu&aacute;rio";
textArray6[iIndex++]="Tempo Decorrido";
textArray6[iIndex++]="Protocolo";
textArray6[iIndex++]="Porta";
textArray6[iIndex++]="Status";
textArray6[iIndex++]="Bytes Impressos";
textArray6[iIndex++]='<input type=button value=" Fechar " onClick="window.close()">';
iIndex = 0;

textArray7[iIndex++]="Grupo de Trabalho";
textArray7[iIndex++]="Nome:";
textArray7[iIndex++]="Compartilhamento";
textArray7[iIndex++]="Impressora:";
iIndex = 0;

function CharacterEncoding()
{
	document.write('<META HTTP-EQUIV="CONTENT-TYPE" CONTENT="TEXT/HTML; charset=iso-8859-1">');
}

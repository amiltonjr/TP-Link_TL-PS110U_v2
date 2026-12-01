tabindex = 0;
textindex = 0;
var iIndex = 0;
tabArray=['Servidor de Impress&atilde;o USB &bull; FW 0028 Mod','Status','Configura&ccedil;&atilde;o','Ferramentas','Reiniciar','Sistema','TCP/IP','NetWare','AppleTalk','SNMP','SMB','',''];

headArray[iIndex++] = "<BR>Configure as informa&ccedil;&otilde;es gerais do sistema e a senha de acesso.<br>";
headArray[iIndex++] = "<BR>Configure o endere&ccedil;o IP (DHCP ou est&aacute;tico) do servidor de impress&atilde;o.";
headArray[iIndex++] = "<BR>Configure as op&ccedil;&otilde;es de rede NetWare.";
headArray[iIndex++] = "<BR>Configure as op&ccedil;&otilde;es de rede AppleTalk.<br>";
headArray[iIndex++] = "<BR>Configure as comunidades e traps SNMP.";
headArray[iIndex++] = "<BR>Configure o compartilhamento SMB (no Windows 10/11 requer cliente SMBv1 ativo).";
iIndex = 0;

textArray0[iIndex++]="Alerta por E-mail";
textArray0[iIndex++]="Alerta por E-mail:";
textArray0[iIndex++]="Desativado";
textArray0[iIndex++]="Ativado";
textArray0[iIndex++]="IP do Servidor SMTP:";
textArray0[iIndex++]="E-mail do Administrador:";
textArray0[iIndex++]="Configura&ccedil;&otilde;es do Sistema";
textArray0[iIndex++]="Nome do Servidor :";
textArray0[iIndex++]="Contato do Sistema :";
textArray0[iIndex++]="Localiza&ccedil;&atilde;o :";
textArray0[iIndex++]="Senha do Administrador";
textArray0[iIndex++]="Usu&aacute;rio :";
textArray0[iIndex++]="admin";
textArray0[iIndex++]="Senha :";
textArray0[iIndex++]="Confirmar senha :";
textArray0[iIndex++]='<input type="button" value="Salvar e Reiniciar" onClick="return CheckPwd(';
textArray0[iIndex++]="'RESTART.HTM');";
textArray0[iIndex++]='">';
iIndex = 0;

textArray1[iIndex++]="Configura&ccedil;&otilde;es da Porta";
textArray1[iIndex++]="Porta de Impress&atilde;o 1:";
textArray1[iIndex++]='<input type="button" value="Salvar e Reiniciar" onClick="return SaveSetting(';
textArray1[iIndex++]="'RESTART.HTM');";
textArray1[iIndex++]='">';
iIndex = 0;

textArray2[iIndex++]="Configura&ccedil;&otilde;es TCP/IP";
textArray2[iIndex++]="Obter IP automaticamente (DHCP/BOOTP)";
textArray2[iIndex++]="Usar o seguinte endere&ccedil;o IP fixo";
textArray2[iIndex++]="Endere&ccedil;o IP:";
textArray2[iIndex++]="M&aacute;scara de Sub-rede:";
textArray2[iIndex++]="Gateway Padr&atilde;o:";
textArray2[iIndex++]="Rendezvous";
textArray2[iIndex++]="Rendezvous:";
textArray2[iIndex++]="Nome do Servi&ccedil;o:";
textArray2[iIndex++]='<input type="button" value="Salvar e Reiniciar" onClick="return SaveSetting(';
textArray2[iIndex++]="'RESTART.HTM');";
textArray2[iIndex++]='">';
iIndex = 0;

textArray3[iIndex++]="Configura&ccedil;&otilde;es AppleTalk";
textArray3[iIndex++]="Zona AppleTalk:";
textArray3[iIndex++]="Nome da Porta:";
textArray3[iIndex++]="Configura&ccedil;&atilde;o da Impressora";
textArray3[iIndex++]="Tipo:";
textArray3[iIndex++]="Protocolo Bin&aacute;rio:";
textArray3[iIndex++]='<input type=button value="Salvar e Reiniciar" onClick="return SaveSetting(';
textArray3[iIndex++]="'RESTART.HTM');";
textArray3[iIndex++]='">';
iIndex = 0;

textArray4[iIndex++]="Comunidades SNMP";
textArray4[iIndex++]="Suporte HP WebJetAdmin :";
textArray4[iIndex++]="Desativado";
textArray4[iIndex++]="Ativado";
textArray4[iIndex++]="Comunidade SNMP 1 :";
textArray4[iIndex++]="Privil&eacute;gio :";
textArray4[iIndex++]="Somente Leitura";
textArray4[iIndex++]="Leitura e Escrita";
textArray4[iIndex++]="Comunidade SNMP 2 :";
textArray4[iIndex++]="Privil&eacute;gio :";
textArray4[iIndex++]="Somente Leitura";
textArray4[iIndex++]="Leitura e Escrita";
textArray4[iIndex++]="Traps SNMP";
textArray4[iIndex++]="Enviar Traps SNMP :";
textArray4[iIndex++]="Desativado";
textArray4[iIndex++]="Ativado";
textArray4[iIndex++]="Traps de Autentica&ccedil;&atilde;o :";
textArray4[iIndex++]="Desativado";
textArray4[iIndex++]="Ativado";
textArray4[iIndex++]="Endere&ccedil;o Trap 1 :";
textArray4[iIndex++]="Endere&ccedil;o Trap 2 :";
textArray4[iIndex++]='<input type="button" value="Salvar e Reiniciar" onClick="return SaveSetting(';
textArray4[iIndex++]="'RESTART.HTM');";
textArray4[iIndex++]='">';
iIndex = 0;

textArray5[iIndex++]='<INPUT TYPE=button VALUE=" Fechar " onClick="window.close()">';
iIndex = 0;

textArray7[iIndex++]="ERRO";
textArray7[iIndex++]="Endere&ccedil;o IP inv&aacute;lido";
textArray7[iIndex++]="M&aacute;scara de Sub-rede inv&aacute;lida";
textArray7[iIndex++]="Endere&ccedil;o de Gateway inv&aacute;lido";
textArray7[iIndex++]="Intervalo de consulta inv&aacute;lido";
textArray7[iIndex++]="Nome do Servidor inv&aacute;lido";
textArray7[iIndex++]="Nome do Servidor de Arquivos inv&aacute;lido";
textArray7[iIndex++]="Servidor DHCP/BOOTP n&atilde;o encontrado";
textArray7[iIndex++]="Endere&ccedil;o IP Trap SNMP inv&aacute;lido";
textArray7[iIndex++]="A senha e a confirma&ccedil;&atilde;o n&atilde;o conferem";
textArray7[iIndex++]="Firmware inv&aacute;lida ou falha na atualiza&ccedil;&atilde;o";
textArray7[iIndex++]="Falha ao importar o arquivo CFG";
textArray7[iIndex++]="";
textArray7[iIndex++]="Voltar";
iIndex = 0;

textArray8[iIndex++]="Configura&ccedil;&otilde;es Gerais";
textArray8[iIndex++]="Nome do Servidor :";
textArray8[iIndex++]="Intervalo de Consulta :";
textArray8[iIndex++]="&nbsp;segundos (m&iacute;n: 3s, m&aacute;x: 29s)";
textArray8[iIndex++]="Senha de Logon :";
textArray8[iIndex++]="NetWare NDS";
textArray8[iIndex++]="Usar Modo NDS :";
textArray8[iIndex++]="Desativado";
textArray8[iIndex++]="Ativado";
textArray8[iIndex++]="&Aacute;rvore NDS :";
textArray8[iIndex++]="Contexto NDS :";
textArray8[iIndex++]="NetWare Bindery";
textArray8[iIndex++]="Usar Modo Bindery :";
textArray8[iIndex++]="Desativado";
textArray8[iIndex++]="Ativado";
textArray8[iIndex++]="Servidor de Arquivos :";
textArray8[iIndex++]="Servidor de Arquivos n&atilde;o encontrado!";
textArray8[iIndex++]='<input type="button" value="Salvar e Reiniciar" onClick="return SaveSetting(';
textArray8[iIndex++]="'RESTART.HTM');";
textArray8[iIndex++]='">';
iIndex = 0;

textArray9[iIndex++]="Grupo de Trabalho (Workgroup)";
textArray9[iIndex++]="Nome:";
textArray9[iIndex++]="Nome de Compartilhamento";
textArray9[iIndex++]="Impressora:";
textArray9[iIndex++]='<input type="button" value="Salvar e Reiniciar" onClick="return SaveSetting(';
textArray9[iIndex++]="'RESTART.HTM');";
textArray9[iIndex++]='">';
iIndex = 0;

function CharacterEncoding()
{
	document.write('<META HTTP-EQUIV="CONTENT-TYPE" CONTENT="TEXT/HTML; charset=iso-8859-1">');
}

function CheckPwd(szURL)
{
	if(document.forms[0].SetupPWD.value != document.forms[0].ConfirmPWD.value && document.forms[0].SetupPWD.value != "ZO__I-SetupPassword" )
	{
		alert("As senhas digitadas n\u00e3o conferem!");
		return false;
	}
	document.forms[0].action=szURL;
	document.forms[0].submit();
	return false;
}

function CheckLPRQueueName(szURL)
{
	if ((document.forms[0].LPRQueue1.value == '')
		||(document.forms[0].LPRQueue2.value == '')
		||(document.forms[0].LPRQueue3.value == ''))
	{
		alert("ERRO! O nome da fila LPR n\u00e3o pode ficar vazio!");
		return false;
	}
	else if ((document.forms[0].LPRQueue1.value == document.forms[0].LPRQueue2.value)
		||(document.forms[0].LPRQueue2.value == document.forms[0].LPRQueue3.value)
		||(document.forms[0].LPRQueue1.value == document.forms[0].LPRQueue3.value))
	{
		alert("ERRO! Os nomes das filas LPR n\u00e3o podem ser iguais!");
		return false;
	}
	document.forms[0].action=szURL;
	document.forms[0].submit();
	return false;
}

function CheckSMB(szURL)
{
	if(document.forms[0].SMBWorkGroup.value == '')
	{
		alert("ERRO! O nome do grupo de trabalho n\u00e3o pode ficar vazio!");
		return false;
	}
	if(document.forms[0].SMBPrint1.value == '')
	{
		alert("ERRO! O nome compartilhado da impressora SMB n\u00e3o pode ficar vazio!");
		return false;
	}
	document.forms[0].action=szURL;
	document.forms[0].submit();
	return false;
}

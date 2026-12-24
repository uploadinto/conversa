# Conversa

[Abrir o Conversa](https://conversa-eight-ruddy.vercel.app/)

Cliente web XMPP em português sob MPL 2.0. Usa Converse.js 14.0.1, https://github.com/conversejs/converse.js . O build verifica o pacote npm e hospeda os arquivos localmente.

## Atualizações

O projeto conversa na Vercel está conectado ao ramo main de uploadinto/conversa. Confira o resultado de cada alteração na aba Deployments.

## Publicar em outra conta

1. Envie os arquivos extraídos para a raiz do repositório conversa.
2. Em https://vercel.com/new importe o repositório pessoal e selecione Other. Mantenha a raiz padrão. vercel.json define bash build.sh e saída public. Clique em Deploy.
3. Abra o domínio HTTPS. Não configure segredos ou senhas na Vercel.

## Conversar

Crie uma conta externa no [XMPP.jp](https://www.xmpp.jp/signup). Volte e digite apenas a parte anterior a @xmpp.jp e a senha. Adicione o endereço XMPP completo da outra pessoa. Use somente uma instalação confiável e marque dispositivo confiável apenas em aparelho pessoal. Verifique o cadeado OMEMO e compare as impressões digitais por outro canal. O servidor ainda vê metadados. Não envie dados sensíveis se o cadeado estiver aberto.

A Vercel entrega a interface. O navegador conecta diretamente ao XMPP.jp via BOSH sobre HTTPS. Cadastro, disponibilidade, compatibilidade com a origem da página e retenção dependem do provedor. Não há servidor XMPP próprio.

## Testar localmente

Execute bash build.sh com npm, tar e sha256sum disponíveis. Depois execute python3 -m http.server 8080 -d public e abra http://localhost:8080 . Teste com duas contas em perfis separados antes de usar para mensagens privadas.

# Sideways Drift Club

Site público e downloads oficiais do jogo para Windows e Android.

https://sideways-drift-club.lighttang18.chatgpt.site/

## Como editar sem trocar o endereço

A publicação original consulta a branch main deste repositório público pelo ID do repositório e carrega uma revisão única da interface em um quadro isolado. Qualquer pessoa com permissão de escrita em main pode alterar o que os jogadores veem. Proteja a conta com verificação em duas etapas. Não renomeie, exclua ou transfira o repositório. Não há credenciais do Sites nem dados de jogadores neste projeto.

Para trabalhar em outra conta ChatGPT, conecte o GitHub em Configurações > Aplicativos, entre com o GitHub que administra este repositório e permita acesso a ele. Use um ambiente com gravação, como Codex. Se o conector só permitir leitura, faça o commit pelo GitHub. Uma alteração em branch de teste só aparece ao ser mesclada em main.

- site/index.html contém estrutura, títulos, textos e seções.
- site/style.css controla layout, responsividade, cores e efeitos.
- site/site.js controla interações, carros, pistas e catálogo.
- site/media guarda marca, imagens, fontes, créditos e trailer.
- site/versoes.json contém o catálogo de base e eventuais pacotes por blocos.

Mantenha os nomes dos quatro arquivos principais, o elemento head, as tags originais que incluem style.css e site.js, e o fechamento de body. A ponte incorpora o CSS e o JavaScript desses arquivos. Referências relativas a media/ apontam para a revisão do GitHub. A área isolada não tem acesso a cookies, armazenamento da página principal ou navegação da janela superior. Preserve os créditos e o uso não comercial. Para uma remodelação, ajuste HTML, CSS e JS em conjunto. Use recursos públicos, sem segredos. Para reverter uma alteração faça um commit de reversão no GitHub.

## Atualizar o jogo pelo navegador

1. Gere e teste o pacote final e, no Android, conserve a assinatura. Nunca publique o ZIP de desenvolvimento.
2. Em Releases > Draft a new release, crie uma tag como v5.2. Para subir uma plataforma por vez, use v5.2-Windows ou v5.2-Android.
3. Anexe Sideways-5.2-Windows.zip e/ou Sideways-5.2-Android.apk. Use o mesmo número na tag e no arquivo, com maiúsculas e minúsculas como no exemplo. Escreva título e notas para os jogadores. Use uma versão maior que a anterior. Não substitua os arquivos de uma versão já lançada.
4. Só clique em Publish release quando autorizar o lançamento público. Rascunhos, pré-lançamentos e os links de código gerados automaticamente pelo GitHub ficam de fora. O site usa os 50 lançamentos mais recentes e escolhe a maior versão por sistema. Ele consulta as novidades a cada 90 segundos na aba visível. A API e o navegador podem usar cache.
5. Reabra o endereço original após alguns minutos, confira os dois números e teste os downloads. A edição visual é consultada ao abrir a página, com cache de revisão de dois minutos. Com GitHub indisponível ou limite de consultas, a versão local 5.0 pode ser exibida. O endereço original com ?local=1 força a cópia de segurança.

## Alternativa para o Codex com Git

Se a ferramenta não puder anexar binários em Releases, é possível publicar os arquivos em blocos. Use Python 3.11+ na raiz. Rode o comando apenas com pacotes finais que o proprietário aprovou para publicação pública.

    python3 -B ferramentas/lancar.py /caminho/Sideways-5.2-Windows.zip --titulo "Nome da atualização" --notas "O que mudou"
    python3 -B ferramentas/teste.py
    node --check site/site.js
    node ferramentas/teste-web.cjs

Confira o catálogo, os hashes e os blocos gerados. Faça commits dos blocos em pequenos lotes numa branch de trabalho e adicione site/versoes.json por último. Mescle tudo na main somente ao final. Cada bloco tem até 8 MiB e é validado pelo navegador. O servidor original já tem os blocos 5.0. Evite duplicar uma mesma versão no JSON e em Releases. Prefira Releases para não aumentar o histórico Git. Para manter os dois sistemas funcionais, preserve o catálogo de base.

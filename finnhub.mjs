const chave = process.env.FINNHUB_API_KEY;
const url = "https://finnhub.io/api/v1/news?category=general";

async function buscarNoticias() {
  if (!chave) {
    console.log("Chave não encontrada. Confira o arquivo .env");
    return;
  }

  const resposta = await fetch(url, {
    headers: { "X-Finnhub-Token": chave },
  });

  if (!resposta.ok) {
    console.log("Erro na API:", resposta.status);
    return;
  }

  const noticias = await resposta.json();

  for (const noticia of noticias.slice(0, 10)) {
    const data = new Date(noticia.datetime * 1000).toLocaleString("pt-BR");
    console.log(`[${data}] ${noticia.source}`);
    console.log(noticia.headline);
    console.log(noticia.url);
    console.log("---");
  }
}

buscarNoticias();
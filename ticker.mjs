const chave = process.env.FINNHUB_API_KEY;
const ticker = (process.argv[2] ?? "AAPL").toUpperCase();

function formatarData(data) {
  return data.toISOString().slice(0, 10); // AAAA-MM-DD
}

async function buscarPorTicker() {
  if (!chave) {
    console.log("Chave não encontrada. Confira o arquivo .env");
    return;
  }

  const hoje = new Date();
  const seteDiasAtras = new Date(hoje.getTime() - 7 * 24 * 60 * 60 * 1000);

  const parametros = new URLSearchParams({
    symbol: ticker,
    from: formatarData(seteDiasAtras),
    to: formatarData(hoje),
  });

  const url = `https://finnhub.io/api/v1/company-news?${parametros}`;
  const resposta = await fetch(url, {
    headers: { "X-Finnhub-Token": chave },
  });

  if (!resposta.ok) {
    console.log("Erro na API:", resposta.status);
    return;
  }

  const noticias = await resposta.json();
  console.log(`${noticias.length} notícias sobre ${ticker}\n`);

  noticias.sort((a, b) => b.datetime - a.datetime); // mais recentes primeiro

  for (const noticia of noticias.slice(0, 10)) {
    const data = new Date(noticia.datetime * 1000).toLocaleString("pt-BR");
    console.log(`[${data}] ${noticia.source}`);
    console.log(noticia.headline);
    console.log(noticia.url);
    console.log("---");
  }
}

buscarPorTicker();
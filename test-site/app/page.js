import Parser from "rss-parser";

const empresas = {
  PETR4: "petrobras",
  PETR3: "petrobras",
  VALE3: "vale",
  ITUB4: "itaú",
  BBAS3: "banco do brasil",
};

export default async function Home({ searchParams }) {
  const { q = "" } = await searchParams;
  const busca = String(q).trim();

  const parser = new Parser();
  const feed = await parser.parseURL("https://www.infomoney.com.br/feed/");

  const termos = [busca.toLowerCase(), empresas[busca.toUpperCase()]].filter(Boolean);

  const noticias = feed.items.filter((noticia) => {
    if (!busca) return true;
    const texto = `${noticia.title} ${noticia.contentSnippet ?? ""}`.toLowerCase();
    return termos.some((termo) => texto.includes(termo));
  });

  return (
    <main style={{ maxWidth: 700, margin: "0 auto", padding: 16 }}>
      <h1>Radar do Mercado</h1>
      <p>Nada aqui é recomendação de investimento.</p>

      <form>
        <input name="q" defaultValue={busca} placeholder="PETR4, VALE3, dólar..." />
        <button type="submit">Buscar</button>
      </form>

      {noticias.length === 0 && <p>Nenhuma notícia encontrada.</p>}

      {noticias.map((noticia) => (
        <article key={noticia.link} style={{ marginTop: 24 }}>
          <small>
            InfoMoney •{" "}
            {new Date(noticia.isoDate).toLocaleString("pt-BR", {
              timeZone: "America/Sao_Paulo",
            })}
          </small>
          <h2>
            <a href={noticia.link} target="_blank">{noticia.title}</a>
          </h2>
        </article>
      ))}
    </main>
  );
}
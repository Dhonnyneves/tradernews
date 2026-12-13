const url = "https://hn.algolia.com/api/v1/search?tags=front_page";

async function buscarNoticias() {
  const resposta = await fetch(url);

  if (!resposta.ok) {
    console.log("Erro na API:", resposta.status);
    return;
  }

  const dados = await resposta.json();

  for (const noticia of dados.hits.slice(0, 10)) {
    console.log(noticia.title);
    console.log("Autor:", noticia.author);
    console.log(noticia.url ?? "(sem link)");
    console.log("---");
  }
}

buscarNoticias();
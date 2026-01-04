
const $article_parent_div = document.querySelector('article').parentNode;
let last_appeared_div_index = null;

const observer = new MutationObserver(records => {
    let div_index = null;
    [...$article_parent_div.children].forEach((e, i) => {
        if (e.tagName.toLowerCase() === 'div') {
            div_index = i;
            return;
        }
    });

    const hide_article = $article => {
            $article.children[0].children[1].style.display = 'None';
            $article.children[0].children[2].style.display = 'None';
    };

    if (div_index !== null) {
        last_appeared_div_index = div_index;
        [...$article_parent_div.children].slice(div_index+1).forEach(hide_article);
    }
    else if (last_appeared_div_index < 3) {
        [...$article_parent_div.children].forEach(hide_article);
    }

    last_div_index = div_index;
});

observer.observe($article_parent_div, {
    childList: true
});


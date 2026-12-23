// Messagerie : plus de boutons « Envoyer un devis » / « Proposer un prix » sous la conversation.
// Le devis reste un outil vendeur : un raccourci « Devis à préparer » apparaît en haut de la messagerie, seulement pour les vendeurs.
{
const isSeller=()=>!!(D.user&&D.user.role&&D.user.role!="Acheteur");
const ch17=V.chat;V.chat=()=>String(ch17()).replace(/<div style="display:flex;gap:12px;margin-top:16px;flex-wrap:wrap"><button class="btn o" data-m="devis">[\s\S]*?<\/button><button class="btn o" data-m="prix">[\s\S]*?<\/button><\/div>/,"");
const ms17=V.messages;V.messages=()=>{const h=String(ms17());if(!isSeller()||typeof V.devis!="function")return h;
 const me=(window.MBF.shop&&window.MBF.shop())||"",l=(D.quotes||[]).filter(q=>q.v==me),n=l.filter(q=>!q.reply).length;
 const card=`<button class="xdq" data-go="devis"><span class="xdqi">${typeof I=="function"?I("file",20):""}</span><span class="xdqt"><b>Devis clients</b><small>${n?n+" demande"+(n>1?"s":"")+" à chiffrer":"Répondez aux demandes de devis de vos clients"}</small></span>${n?`<span class="bd">${n}</span>`:""}<span class="xdqa">›</span></button>`;
 return h.replace(/(Vos échanges, vos bonnes affaires\.<\/p>)/,"$1"+card)};
}

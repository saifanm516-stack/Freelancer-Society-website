/* =====================================================
   MY PROJECTS - this is the only file you need to edit
   to add new products. No coding knowledge needed.

   HOW TO ADD A PRODUCT: copy the example block below, put it
   under the "ADD YOUR PRODUCTS" line, then change the words:

   addProject({
     title:    "Birthday Poster",
     category: "Design",
     price:    "BDT 50",
     image:    "birthday-poster.jpg",
     pages:    ["birthday-poster.jpg", "birthday-poster-2.jpg"],
     link:     ""
   });

   - image: the card picture. Upload the picture to GitHub
     next to this file and write its file name here.
   - pages: (optional) more pictures. People can open and
     swipe through them. Leave it out for a single picture.
   - link: (optional) a video or page link starting with
     https://  (for example a YouTube link). It opens when
     someone clicks the card. Leave "" if not needed.
   - New products appear first on the website.
   ===================================================== */

/* EXAMPLE (this is only a sample, it is switched off):

addProject({
  title: "Birthday Poster",
  category: "Design",
  price: "BDT 50",
  image: "birthday-poster.jpg",
  pages: ["birthday-poster.jpg", "birthday-poster-2.jpg"],
  link: ""
});

*/

/* ---------- ADD YOUR PRODUCTS BELOW THIS LINE ---------- */



/* ---------- OPTIONAL: manage products from Google Sheets ----------
   1. Make a Google Sheet with these column names in row 1:
        title | category | price | image | link | pages
      (in the pages column separate several pictures with the | sign)
   2. File > Share > Publish to web > choose the sheet and "CSV" > Publish.
   3. Copy the link it gives you and paste it between the quotes below.
   After that, every row you add to the sheet appears on the website
   automatically. Pictures must be full web addresses (https://...)
   or file names uploaded to GitHub. Leave empty to turn this off. */
var SHEET_CSV_URL = "";

/* ================= system code, do not change below ================= */
function addProject(o){
  var safe=function(u){return String(u||"").replace(/[()'"\s]/g,function(c){return encodeURIComponent(c)})};
  var it={t:o.title||"Untitled",c:o.category||"Other",p:o.price||"Contact for price",l:o.link||""};
  if(o.image)it.img=safe(o.image);
  if(o.pages&&o.pages.length){var k="u"+base.length+"_"+Math.floor(Math.random()*1e6);GAL[k]=o.pages.map(safe);it.gal=k}
  base.unshift(it);
}
function fsCsv(t){var r=[],row=[],f="",q=false,i,c;for(i=0;i<t.length;i++){c=t[i];if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else if(c=='"')q=true;else if(c==","){row.push(f);f=""}else if(c=="\n"||c=="\r"){if(c=="\r"&&t[i+1]=="\n")i++;row.push(f);r.push(row);row=[];f=""}else f+=c}if(f!==""||row.length){row.push(f);r.push(row)}return r}
if(SHEET_CSV_URL){
  fetch(SHEET_CSV_URL).then(function(x){return x.text()}).then(function(t){
    var rows=fsCsv(t),h=rows.shift().map(function(x){return x.trim().toLowerCase()}),ix=function(n){return h.indexOf(n)};
    rows.reverse().forEach(function(r){var g=function(n){return ix(n)<0?"":(r[ix(n)]||"").trim()};if(!g("title"))return;
      addProject({title:g("title"),category:g("category"),price:g("price"),image:g("image"),link:/^https:\/\//.test(g("link"))?g("link"):"",pages:g("pages")?g("pages").split("|").map(function(s){return s.trim()}).filter(Boolean):null})});
    (function w(){window.fsRefresh?window.fsRefresh():setTimeout(w,100)})();
  }).catch(function(){});
}

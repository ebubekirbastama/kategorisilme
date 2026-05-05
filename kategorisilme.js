(async () => {
  const baseUrl = location.origin;

  // CSRF otomatik al
  const csrfToken =
    document.querySelector('input[name="csrf_token"]')?.value ||
    $x("//*[@name='csrf_token']")[0]?.getAttribute("value");

  if (!csrfToken) {
    console.error("CSRF token bulunamadı");
    return;
  }

  // ID'leri otomatik çek (table ilk kolon)
  const ids = Array.from(document.querySelectorAll("table tbody tr td:first-child"))
    .map(td => parseInt(td.innerText.trim()))
    .filter(id => !isNaN(id));

  console.log("Bulunan ID sayısı:", ids.length);
  console.log(ids);

  for (const id of ids) {
    try {
      await fetch(`${baseUrl}/Category/deleteCategoryPost`, {
        method: "POST",
        headers: {
          "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
          "x-requested-with": "XMLHttpRequest"
        },
        credentials: "include",
        body: `sysLangId=2&csrf_token=${csrfToken}&id=${id}`
      });

      console.log("✔ silindi:", id);

      // küçük delay (rate limit / ban önleme)
      await new Promise(r => setTimeout(r, 200));

    } catch (err) {
      console.error("✖ hata:", id, err);
    }
  }

  console.log("Bitti 🚀");
})();

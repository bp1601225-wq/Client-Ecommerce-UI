
[
    "William Akuamoah",
    "Aps. Emmanuel Kwasi Appiah",
    "Aps Nyamedor Bright",
    "Justice Kusi",
    "Aps. Vincent Anane Denteh",
    "Isaac Opoku",
    "Philomina Mireku",
    "Aps Ebenezer Hagan",
    "Appiah Agyei Alexander",
    "Simeon Nyarko Teye",
    "Ps. Samuel Avornyo",
    "Prince Marfo Kwakye",
    "Bennett Nana Ayisi",
    "Pastor Alexandar Nyame",
    "Aps James Ortin Agyin",
    "Ps. Alex Ansah Larbi",
    "Samy Ofori Darko",
    "Kimble Boama Darko",
    "Eld Sowah",
    "Benjamin Ofei Badu",
    "Albert Gyimah",
    "Mark Asare",
    "Aps. Paul Danso",
    "Barbara Adugyimfua",
    "David Tagoe",
    "Sammy Aidoo",
    "Daniel Tetteh",
    "Joseph Kwame Oppong",
    "Ps. Paul Odai Laryea",
    "Mercy Ntsiful",
    "Seth Addo",
    "Ezra Adu Gyamfi",
    "Stephen Opoku",
    "Jew Amponsah",
    "Sitso Dovia",
    "Kwaku Inkoom",
    "Ebenezer Opoku",
    "Badu-Nkansah Yaw",
    "Ps. Tandoh Frank Musah",
    "Enoch Agyei",
    "Joshua Kwame Salvation",
    "Augustine Amoateng",
    "Amos Darko",
    "CHRISTABEL TAMIAH",
    "EBENEZER ARHIN",
    "Deborah Appiah",
    "Douglas Armah Baidoo",
    "Jerry John",
    "Firang Boakye",
    "Richard Aurthur",
    "Patience Obeng-Kusi",
    "Samuel Mawuko",
    "Frimpong Aekomah Kwame",
    "Betty Amaniampong",
    "Elizabeth Anin Kwakye",
    "Cudjoe Henry Samuel",
    "Silvanus Nyarko",
    "Sammuel Asiedu",
    "Ruth Keelson",
    "Bismark Owusu Ampong",
    "Abigail Amponsem",
    "Priscillah Yawa Adusei",
    "Charis Nyamah Obeng",
    "Trust Keebbie Yahweh",
    "Samuel Mantey Adoo",
    "Priscilla Amoah",
    "Diana Frema Nyarko",
    "Ps. Emmanuel Kwabena Apaah",
    "Pastor Benedict Eghan",
    "Hanrietta T Awuah",
    "Aps. Samuel Gyau Obuobi",
    "Ps. Frank Amoah - Owusu",
    "Hamza Obuobi Osei",
    "Aps Emmanuel Agyemang Bekoe",
    "Ps. James Kusi Owusu",
    "Victoria Kumi wood",
    "Ps Nicholas Kumi",
    "Ralphael Sunkwa",
    "Sammuel Ainoo",
    "Evg. Abraham Addae Agyemang",
    "Ps. Kennin",
    "Emmanuel Adjei Sakyi",
    "Emmanuel Atsu Agbenu",
    "Esther Danso",
    "Ebenezer Owusu",
    "Ebenezer Agyapong",
    "Marian Awuzah",
    "Zerubabel",
    "Albert Opoku",
    "Prince Kojo Asare",
    "Joseph Attoh",
    "Solomon Nii Tackie",
    "Kingsford Kyei-Mensah",
    "Benjamin Zii",
    "Joshua Appauh Heizel",
    "Fred Amoako",
    "Daniel Nuamah",
    "B.G Kumi-Wood",
    "Eunice Anima Pumpanni",
    "Rachael Sagoe",
    "Belinda Otabil"
]

(async () => {
  const search = document.querySelector(
    'input[placeholder="Search by name or ID…"]'
  );

  if (!search) {
    console.error("Search field not found. Open the Assignments page.");
    return;
  }

  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value"
  ).set;

  const testNames = employees.slice(0, 3);

  for (const name of testNames) {
    console.log("Searching:", name);

    setter.call(search, name);
    search.dispatchEvent(new Event("input", { bubbles: true }));
    search.dispatchEvent(new Event("change", { bubbles: true }));
    search.dispatchEvent(new KeyboardEvent("keyup", {
      bubbles: true,
      key: "h"
    }));

    await new Promise(resolve => setTimeout(resolve, 1200));

    const rows = [...document.querySelectorAll("table tr")]
      .map(row =>
        [...row.querySelectorAll("th, td")]
          .map(cell => cell.innerText.trim())
      );

    console.log("RESULT FOR:", name);
    console.table(rows);
  }
})();
async function creattext() {
  try {
    let res = await fetch("http://localhost:3000/text");
    if (res.ok) {
      let data = await res.json();
      data.map((story) => {
        document.querySelector("#text1").innerHTML += `
       <p
        class="w-[93%] mx-auto text-[#2e343b] text-[14px] font-extralight text-justify"
      >
       ${story.text}<br />${story.text2}
      </p>
      <p
        class="w-[93%] mx-auto text-[#7e7e7e] text-[12px] font-extralight text-justify pt-15"
      >
       ${story.text3}
        <span class="text-[#0089ff] text-[12px]">فروشگاه اینترنتی جانبی</span>
       ${story.text4}
      </p>
        `;
      });
    }
  } catch (error) {
    console.log(error);
  }
}
export { creattext };

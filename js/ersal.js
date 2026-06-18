async function creatErsal() {
  try {
    let res = await fetch("http://localhost:3000/ersal");
    if (res.ok) {
      let data = await res.json();
      data.map((story) => {
        document.querySelector("#ersal").innerHTML += `
       <span class="font-bold pt-4">${story.text1}</span>
        <span class="text-red-700 font-bold pt-4">${story.text2}</span>
        <span class="font-bold pt-4"> ${story.text3}</span>
        <span class="text-red-700 font-bold pt-4">${story.text4}</span>
        `;
      });
    }
  } catch (error) {
    console.log(error);
  }
}
export { creatErsal };

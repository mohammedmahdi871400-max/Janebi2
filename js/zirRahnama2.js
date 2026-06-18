async function creatZirRahnama2() {
  try {
    let res = await fetch("http://localhost:3000/zirRahnama2");
    if (res.ok) {
      let data = await res.json();
      data.map((story) => {
        document.querySelector("#zir").innerHTML += `
       <div class="w-[100px] h-[100px] cursor-pointer mr-2 md:mr-0">
          <img src=${story.image} class="w-[150px] h-[130px]" />
        </div>
        `;
      });
    }
  } catch (error) {
    console.log(error);
  }
}
export { creatZirRahnama2 };

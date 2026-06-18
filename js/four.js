async function creatFour() {
  try {
    let res = await fetch("http://localhost:3000/four");
    if (res.ok) {
      let data = await res.json();
      data.map((story) => {
        document.querySelector("#four").innerHTML += `
        <div class="w-full md:w-[24%] h-full mb-4 md:mb-0">
        <a href="#" class="inline-block h-full w-full">
          <img
            src=${story.image}
            alt="Image 1"
            class="w-full h-full rounded-[6px] object-cover"
          />
        </a>
      </div>
        `;
      });
    }
  } catch (error) {
    console.log(error);
  }
}
export { creatFour };

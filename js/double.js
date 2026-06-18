async function creatDouble() {
  try {
    let res = await fetch("http://localhost:3000/double");
    if (res.ok) {
      let data = await res.json();
      data.map((slide) => {
        document.querySelector("#double").innerHTML += `
        <div class="w-[95%] mx-auto md:w-[49%] mb-4 md:mb-0">
        <a href="#" class="">
          <img
            src=${slide.image}
            alt="Image 1"
            class="rounded-[10px] w-full"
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
export { creatDouble };

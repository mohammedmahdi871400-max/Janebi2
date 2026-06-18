async function creatContainer() {
  try {
    let res = await fetch("http://localhost:3000/container");
    if (res.ok) {
      let data = await res.json();
      data.map((story) => {
        document.querySelector("#container").innerHTML += `
       <div class="hidden md:inline-block w-[10%] h-full">
        <a
          href="#"
          class="w-full h-full inline-block flex justify-center align-sub"
        >
          <span class="text-[#2e343b] text-[14px] flex justify-center">
           ${story.span}
          </span>
        </a>
      </div>
        `;
      });
    }
  } catch (error) {
    console.log(error);
  }
}
export { creatContainer };

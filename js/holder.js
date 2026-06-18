async function creatHolder() {
  try {
    let res = await fetch("http://localhost:3000/holder");
    if (res.ok) {
      let data = await res.json();
      data.map((story) => {
        document.querySelector("#holder").innerHTML += `
       <div class="hidden md:inline-block mx-2">
              <a
                class="hidden md:inline-block text-[10px] text-[#7e7e7e] w-full"
                href="#"
                >${story.text1}</a
              >
            </div>
       `;
      });
    }
  } catch (error) {
    console.log(error);
  }
}
export { creatHolder };

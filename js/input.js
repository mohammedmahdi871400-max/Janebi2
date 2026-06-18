async function creatInput() {
  try {
    let res = await fetch("http://localhost:3000/input");
    if (res.ok) {
      let data = await res.json();
      data.map((story) => {
        document.querySelector("#input").innerHTML += `
        <input
              placeholder="${story.text}"
              class="text-[#797676] bg-[#F6F6F6] w-[95%] h-[38px] rounded-[5px] rounded-tl-none rounded-bl-none px-3"
              type="search"
              name=" search"
              id="search"
            />
            <div
              class="w-[38px] h-[38px] bg-[#F6F6F6] rounded-[5px] rounded-r-none"
            >
              <i
                class="${story.i} text-[#797676] pt-5"
              ></i>
            </div>
       `;
      });
    }
  } catch (error) {
    console.log(error);
  }
}
export { creatInput };

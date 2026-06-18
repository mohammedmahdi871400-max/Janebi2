async function creatText() {
  try {
    let res = await fetch("http://localhost:3000/story");
    if (res.ok) {
      let data = await res.json();
      data.map((story) => {
        document.querySelector("#story").innerHTML += `
        <div class="w-[75px] h-[75px] rounded-[50%] justify-evenly mt-2 border">
          <a href="#" class="inline-blockw-full h-full">
            <img
              src=${story.image}
              alt=""
              class="w-full h-full rounded-[50%] p-0.5"
            />
          </a>
          <span class="text-[#2e343b] flex justify-center pt-1 text-[13px]"
            >${story.text}</span
          >
        </div>
        `;
      });
    }
  } catch (error) {
    console.log(error);
  }
}
export { creatText };

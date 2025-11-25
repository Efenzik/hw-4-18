let e="http://localhost:3000/students",t=document.querySelector("#students-table tbody"),n=document.getElementById("get-students-btn"),o=document.getElementById("add-student-form");function d(){fetch(e).then(e=>e.ok?e.json():Promise.reject("error")).then(e=>{var n;return n=e,void(t.innerHTML="",n.forEach(e=>{let n=document.createElement("tr");n.innerHTML=`
      <td>${e.id}</td>
      <td>${e.name}</td>
      <td>${e.age}</td>
      <td>${e.course}</td>
      <td>${e.skills.join(", ")}</td>
      <td>${e.email}</td>
      <td>${e.isEnrolled?"writed":"no"}</td>
      <td>
        <button data-id="${e.id}" class="update-btn">upd</button>
        <button data-id="${e.id}" class="delete-btn">del</button>
      </td>
    `,t.appendChild(n)}))}).catch(e=>console.error(e))}t.addEventListener("click",t=>{let n,o=t.target.dataset.id;t.target.classList.contains("update-btn")&&(n=prompt("new name - "))&&fetch(`${e}/${o}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:n})}).then(e=>e.ok?e.json():Promise.reject("error")).then(()=>d()).catch(e=>console.error(e)),t.target.classList.contains("delete-btn")&&fetch(`${e}/${o}`,{method:"DELETE"}).then(e=>e.ok?d():Promise.reject("error")).catch(e=>console.error(e))}),n.addEventListener("click",d),o.addEventListener("submit",function(t){t.preventDefault(),fetch(e,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:name.value,age:+age.value,course:course.value,skills:skills.value.split(","),email:email.value,isEnrolled:isEnrolled.checked})}).then(e=>e.ok?e.json():Promise.reject("error")).then(()=>{d(),o.reset()}).catch(e=>console.error(e))});
//# sourceMappingURL=hw-4-18.d7f592af.js.map

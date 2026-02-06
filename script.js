/* =========================
   MAIN CONTAINER
========================= */
let main = document.getElementById("main");

/* =========================
   HOME PAGE
========================= */
function showHome() {
  main.innerHTML = `
    <h3>Home</h3>
    <p>Ku soo dhawoow <b>Task Prioritization Dashboard</b>, waa aalad fudud oo sahlan oo loogu talagalay in ay ka caawiso ardayda iyo xirfadlayaasha in ay si wanaagsan u maareeyaan <b>hawl maalmeedkooda</b>.</p>
    <p>Nidaamkan wuxuu u oggolaanayaa isticmaalaha in uu <b>ku daro hawlo cusub</b>, u dejiyo <b>Priority</b>, iyo <b>taariikh dhici</b> si loo hubiyo in hawlaha muhiimka ah aan la hilmaamin.</p>
    <p><b>Tasks-ka</b> waxaa lagu soo bandhigayaa liis cad oo nadiif ah, midabka ayaa muujinaya heerka <b>Priority</b>: <b>red</b> waa High, <b>orange</b> waa Medium, iyo <b>green</b> waa Low.</p>
    <p>Isticmaalayaasha waxay ka filter-gareyn karaan <b>Tasks</b> heerka <b>Priority</b>, si ay u diiradda saaraan hawlaha ugu degdegga badan marka hore.</p>
    <p>Faa’iidada <b>Drag & Drop</b> waxay u oggolaanaysaa in hawlaha si sahlan loo kala beddelo, taasoo ka dhigaysa maareynta <b>Tasks</b> mid firfircoon.</p>
    <p>Nidaamkan wuxuu muujinayaa awooda <b>JavaScript</b> ee ku saabsan in web page-ka si firfircoon loo beddelo iyada oo aan la reload-gareynin.</p>
    <p>Waxaa sidoo kale lagu baran karaa fikradaha muhiimka ah ee web development sida <b>DOM manipulation</b>, <b>event handling</b>, iyo <b>array management</b>.</p>
    <p>Interface-ka waa nadiif oo fudud, taasoo ka dhigaysa isticmaalka mid sahlan xitaa dadka cusub.</p>
    <p>Hawl kasta si fudud ayaa loo <b>ku dari karaa, la arki karaa, lana maamuli karaa</b>, taasoo ku habboon isticmaalka shaqsi, tacliimeed, ama xirfadeed.</p>
    <p>Nidaamku wuxuu dhiirrigeliyaa <b>wax soo saar iyo nidaam</b> iyadoo isticmaaluhu si cad u arki karo <b>hawlaha iyo taariikhaha</b>.</p>
    <p><b>Validation</b> ayaa ka hortagaysa in la geliyo <b>Tasks</b> aan dhammaystirnayn, taasoo ilaalinaysa xogta saxda ah.</p>
    <p>Layout-ka <b>responsive</b> wuxuu hubinayaa in Dashboard-ku si fiican uga shaqeeyo desktop, tablet, iyo mobile.</p>
    <p>Isticmaalka <b>HTML</b>, <b>CSS</b>, iyo <b>Vanilla JavaScript</b> ayaa ka dhigaya mashruuca mid fudud oo beginner-friendly ah.</p>
    <p>Guud ahaan, <b>Task Prioritization Dashboard</b> waa aalad wax ku ool ah, firfircoon, oo waxbarasho leh oo kaa caawinaysa in aad si wanaagsan u maareyso wakhtigaaga iyo hawlahaaga.</p>
    <p>Waxaa loo sameeyay si *functional* iyo *visually clear*, taasoo ka dhigaysa maareynta <b>Tasks</b> mid fudud oo hufan dhammaan isticmaalayaasha.</p>
  `;
}

/* =========================
   TASK PAGE
========================= */
function showTasks() {
  main.innerHTML = `
    <h3>Tasks</h3>

    <input type="text" id="taskName" placeholder="Task name">

    <select id="priority">
      <option value="High">High</option>
      <option value="Medium">Medium</option>
      <option value="Low">Low</option>
    </select>

    <input type="date" id="dueDate">
    <button onclick="addTask()">Add Task</button>

    <hr>

    <button onclick="showAll()">Show All</button>
    <button onclick="filterTasks('High')">High</button>
    <button onclick="filterTasks('Medium')">Medium</button>
    <button onclick="filterTasks('Low')">Low</button>

    <ul id="taskList"></ul>
  `;

  displayTasks(tasks);
}

/* =========================
   ABOUT PAGE
========================= */
function showAbout() {
  main.innerHTML = `
    <h3>About</h3>
    <p>Ku soo dhawoow <b>Task Prioritization Dashboard</b>, waa mashruuc fudud oo wax ku ool ah oo loogu talagalay in uu ka caawiyo isticmaalaha in uu si hufan u maareeyo <b>hawl maalmeedkiisa</b>.</p>
    <p>Mashruucan waxaa lagu sameeyay <b>HTML, CSS</b>, iyo <b>Vanilla JavaScript</b> iyada oo aan la isticmaalin frameworks.</p>
    <p>Waxay muujinaysaa fikradaha muhiimka ah ee horumarinta web-ka sida <b>DOM manipulation</b>, <b>event handling</b>, iyo <b>data management</b>.</p>
    <p>Dashboard-ku wuxuu u oggolaanayaa isticmaalaha in uu <b>ku daro, arko, filter gareeyo</b> iyo in uu <b>drag & drop</b> ku sameeyo <b>Tasks</b> si fudud.</p>
    <p>Mashruucu wuxuu dhiirrigeliyaa hab coding oo wanaagsan, sida <b>form validation</b> iyo qaab-dhismeed nadiif ah oo code ah.</p>
    <p>Waxay sidoo kale ku habboon tahay bilowga barashada JavaScript si loo fahmo sida ay ula falgalayso HTML iyo CSS.</p>
    <p>Iyada oo la adeegsanayo dashboard-kan, isticmaalayaashu waxay horumarin karaan <b>wax soo saarka (productivity)</b> iyo <b>maareynta waqtiga</b>.</p>
    <p>Mashruucu wuxuu bixiyaa waayo-aragnimo waxbarasho oo toos ah, iyadoo la adeegsanayo codsiyo nolosha dhabta ah oo ku saleysan JavaScript kaliya.</p>
    <p>Interface-ka nadiifka ah iyo midka fudud ayaa hubinaya in dhammaan isticmaalayaasha ay si sahlan u fahmi karaan una isticmaali karaan dashboard-ka.</p>
    <p>Guud ahaan, mashruucan waa mid waxbarasho iyo wax ku ool ah, wuxuuna kaa caawinayaa inaad si hufan u maareyso <b>Tasks-kaaga</b> iyo wakhtigaaga.</p>
  `;
}


/* =========================
   HELP PAGE
========================= */
function showHelp() {
  main.innerHTML = `
    <h3>Help</h3>
    <ol>
      <li>Geli magaca <b>Task</b> iyo <b>taariikhda dhici</b> si sax ah.</li>
      <li>Dooro heerka <b>Priority</b> (High, Medium, Low) ka hor intaadan ku darin.</li>
      <li>Guji <b>Add Task</b> si aad u keydiso hawshaada.</li>
      <li>Isticmaal <b>Drag & Drop</b> si aad u kala beddesho <b>Tasks</b> sidaad rabto.</li>
      <li>Isticmaal <b>filter buttons</b> si aad u aragto hawlaha High, Medium ama Low Priority kaliya.</li>
      <li>Hubi inaad buuxiso dhammaan xogta lagama maarmaanka ah, haddii kale alert ayaa soo baxaysa.</li>
      <li>Si aad u nadiifiso ama u bilowdo liis cusub, ka saar Tasks-ka ama refresh page-ka haddii loo baahdo.</li>
    </ol>
  `;
}



/* =========================
   CONTACT PAGE
========================= */
function showContact() {
  main.innerHTML = `
    <h3>Contact Us</h3>

    <input type="text" id="contactName" placeholder="Magacaaga"><br><br>
    <input type="email" id="contactEmail" placeholder="Email-kaaga"><br><br>
    <textarea id="contactMessage" placeholder="Fariintaada"></textarea><br><br>
    <button id="sendBtn">Send</button>
  `;

  document.getElementById("sendBtn").addEventListener("click", function() {
    let name = document.getElementById("contactName").value.trim();
    let email = document.getElementById("contactEmail").value.trim();
    let message = document.getElementById("contactMessage").value.trim();

    // Check for empty fields
    if (name === "" || email === "" || message === "") {
      alert("Error: Fadlan buuxi dhammaan goobaha lagama maarmaanka ah!");
      return;
    }

    // Simple email format validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
      alert("Error: Fadlan geli email sax ah!");
      return;
    }

    // Success alert
    alert("Waa lagu guulaystay, message-ka Aad Dirtay Walaal!");

    // Clear inputs
    document.getElementById("contactName").value = "";
    document.getElementById("contactEmail").value = "";
    document.getElementById("contactMessage").value = "";
  });
}

/* =========================
   TASK LOGIC (SIDII AAD II SOO DIRTAY)
========================= */

// Array to store tasks
let tasks = [];
let draggedIndex = null;

// Add new task
function addTask() {
  let name = document.getElementById("taskName").value;
  let priority = document.getElementById("priority").value;
  let date = document.getElementById("dueDate").value;

  // Validation
  if (name === "" || date === "") {
    alert("Please enter task name and due date");
    return;
  }

  let task = {
    name: name,
    priority: priority,
    date: date
  };

  tasks.push(task);
  displayTasks(tasks);

  // Clear inputs
  document.getElementById("taskName").value = "";
  document.getElementById("dueDate").value = "";
}

// Display tasks
function displayTasks(taskArray) {
  let list = document.getElementById("taskList");
  if (!list) return;

  list.innerHTML = "";

  taskArray.forEach((task, index) => {
    let li = document.createElement("li");
    li.draggable = true;

    li.textContent =
      "Task: " + task.name +
      " | Priority: " + task.priority +
      " | Due: " + task.date;

    // Color based on priority
    if (task.priority === "High") {
      li.style.color = "red";
    } else if (task.priority === "Medium") {
      li.style.color = "orange";
    } else {
      li.style.color = "green";
    }

    // Drag start
    li.addEventListener("dragstart", function () {
      draggedIndex = index;
    });

    // Allow drop
    li.addEventListener("dragover", function (e) {
      e.preventDefault();
    });

    // Drop event
    li.addEventListener("drop", function () {
      let temp = tasks[draggedIndex];
      tasks[draggedIndex] = tasks[index];
      tasks[index] = temp;
      displayTasks(tasks);
    });

    list.appendChild(li);
  });
}

// Filter tasks by priority
function filterTasks(level) {
  let filteredTasks = tasks.filter(function (task) {
    return task.priority === level;
  });

  displayTasks(filteredTasks);
}

// Show all tasks
function showAll() {
  displayTasks(tasks);
}

/* =========================
   DEFAULT PAGE
========================= */
showHome();
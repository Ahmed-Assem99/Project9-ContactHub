var userFullName = document.getElementById("userFullName");
var userPhoneNumber = document.getElementById("userPhoneNumber");
var userEmail = document.getElementById("userEmail");
var userAddress = document.getElementById("userAddress");
var userGroup = document.getElementById("userGroup");
var userNotes = document.getElementById("userNotes");
var userFavorite = document.getElementById("userFavorite");
var userEmergency = document.getElementById("userEmergency");
var totalContacts = document.getElementById("totalContacts");
var favoriteContacts = document.getElementById("favoriteContacts");
var emergencyContacts = document.getElementById("emergencyContacts");
var contactsCount = document.getElementById("contactsCount");
var nameRegex = /^[A-Za-z ]{3,}$/;
var phoneRegex = /^01[0125][0-9]{8}$/;

var currentIndex;
var avatarColors = [
  "#EF4444", // red
  "#F97316", // orange
  "#F59E0B", // amber
  "#10B981", // green
  "#06B6D4", // cyan
  "#3B82F6", // blue
  "#6366F1", // indigo
  "#8B5CF6", // violet
  "#EC4899", // pink
];
var ContactList = [];
if (localStorage.getItem("ContactList") != null) {
  ContactList = JSON.parse(localStorage.getItem("ContactList"));
}
displayContacts();


function addContact() {
  if (!nameRegex.test(userFullName.value)) {
    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Full name must contain at least 3 letters and no numbers."
    });
    return;
  }

  if (!phoneRegex.test(userPhoneNumber.value)) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone Number",
      text: "Enter a valid egyptian number"
    });
    return;
  }

  var duplicateIndex = ContactList.findIndex(function(contact, index) {
    return contact.number === userPhoneNumber.value && index !== currentIndex;
  });

  if (duplicateIndex !== -1) {
    Swal.fire({
      icon: "error",
      title: "Phone Number Already Exists",
      text: "A contact with this phone number already exists."
    });
    return;
  }
    var names = userFullName.value.trim().split(" ");

var initials;
    if (names.length > 1) {
  initials = (names[0][0] + names[names.length - 1][0]).toUpperCase();
} else {
  initials = names[0].slice(0, 2).toUpperCase();
}
var randomColor =
  avatarColors[Math.floor(Math.random() * avatarColors.length)];
  var contact = {
    name: userFullName.value,
    initials: initials,
    color:randomColor,
    number: userPhoneNumber.value,
    email: userEmail.value,
    address: userAddress.value,
    group: userGroup.value,
    notes: userNotes.value,
    favorite: userFavorite.checked,
    emergency: userEmergency.checked,
  };

  if (currentIndex == null) {
    ContactList.push(contact);
  } else {
    ContactList[currentIndex] = contact;
    currentIndex = null;
  }

  localStorage.setItem("ContactList", JSON.stringify(ContactList));

  displayContacts();
  clearForm();
  var modal = bootstrap.Modal.getInstance(
    document.getElementById("addContactModal"),
  );
  modal.hide();
  Swal.fire({
    title: "Added!",
    text: "Contact have been added successfully",
    icon: "success",
  });
}

function displayContacts() {
    contactsCount.innerHTML = ContactList.length;
  var divs = document.getElementById("contacts-divs");
  var searchData = document.querySelector(".search-data");
  var noSearchData = document.querySelector(".no-search-data");
var favoriteCount = 0;
var emergencyCount = 0;

  divs.innerHTML = "";
  var favoritesDiv = document.querySelector(".fav-data");
  favoritesDiv.innerHTML = "";
  var emergencyDiv = document.querySelector(".emer-data");
  emergencyDiv.innerHTML = "";

  for (var i = 0; i < ContactList.length; i++) {
    if (ContactList[i].favorite) {
    favoriteCount++;
}

if (ContactList[i].emergency) {
    emergencyCount++;
}
    divs.innerHTML += `
                    <div class="col-lg-6">
                      <div class="contact-card shadowing">
                        <!-- Header -->
                        <div class="contact-top">
                          <div class="d-flex">
                            <div class="avatar" style="background-color: ${ContactList[i].color};">
                              ${ContactList[i].initials}
                              ${ContactList[i].favorite ? `
<span class="favorite-badge">
  <i class="fa-solid fa-star"></i>
</span>` : ""}

${ContactList[i].emergency ? `
<span class="emergency-badge">
  <i class="fa-solid fa-heart-pulse fa-xs"></i>
</span>` : ""}
                            </div>

                            <div class="ms-3">
                              <h5 class="mb-1"> ${ContactList[i].name}</h5>

                              <div class="small-info">
                                <i class="fa-solid fa-phone"></i>
                                ${ContactList[i].number}
                              </div>

                           
                            </div>
                          </div>
                             <div class="small-info">
                                <i class="fa-solid fa-envelope"></i>
                                ${ContactList[i].email}
                              </div>

                              <div class="small-info">
                                <i class="fa-solid fa-location-dot" style="background-color: #D1FAE4; color: #009866;"></i>
                                ${ContactList[i].address}
                              </div>
                        </div>

                        <!-- Tags -->

                        <div class="contact-tags">
                          <span class="tag work">${ContactList[i].group}</span>

                          <span class="tag emergency">
                            <i class="fa-solid fa-heart-pulse"></i>
                            Emergency
                          </span>
                        </div>

                        <!-- Footer -->

                        <div class="contact-footer">
                          <div>
<a href="tel:${ContactList[i].number}" class="ms-2 icon-btn phone">
  <i class="fa-solid fa-phone"></i>
</a>

<a href="mailto:${ContactList[i].email}" class="ms-3 icon-btn email">
  <i class="fa-solid fa-envelope"></i>
</a>
                          </div>

                          <div>
                            <button class="icon-btn fav" onclick="toggleFavorite(${i})">
                              <i class="fa-solid fa-star"></i>
                            </button>

                            <button class="icon-btn heart" onclick="toggleEmergency(${i})">
                              <i class="fa-solid fa-heart-pulse"></i>
                            </button>

                            <button class="icon-btn edit" onclick="patchContact(${i})">
                              <i class="fa-solid fa-pen"></i>
                            </button>

                            <button class="icon-btn delete" onclick="deleteContact(${i})">
                              <i class="fa-solid fa-trash"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>`;
    if (ContactList[i].favorite) {
      favoritesDiv.innerHTML += `
        <div class="favorite-item">
          <div class="avatar small-avatar" style="background-color: ${ContactList[i].color};">${ContactList[i].initials}</div>
          <div class="flex-grow-1 ms-3">
            <h6 class="mb-0">${ContactList[i].name}</h6>
            <small>${ContactList[i].number}</small>
          </div>
          <a href="tel:${ContactList[i].number}" class="call-btn d-inline-flex justify-content-center align-items-center text-decoration-none">
            <i class="fa-solid fa-phone"></i>
          </a>
        </div>`;
    }

    if (ContactList[i].emergency) {
      emergencyDiv.innerHTML += `
        <div class="favorite-item">
          <div class="avatar small-avatar" style="background-color: ${ContactList[i].color};">${ContactList[i].initials}</div>
          <div class="flex-grow-1 ms-3">
            <h6 class="mb-0 text-black">${ContactList[i].name}</h6>
            <small class="text-secondary">${ContactList[i].number}</small>
          </div>
          <a href="tel:${ContactList[i].number}" class="dec-btn d-inline-flex justify-content-center align-items-center text-decoration-none">
            <i class="fa-solid fa-phone"></i>
          </a>
        </div>`;
    }
  }

totalContacts.innerHTML = ContactList.length;
favoriteContacts.innerHTML = favoriteCount;
emergencyContacts.innerHTML = emergencyCount;
  // After the for loop
  if (favoritesDiv.innerHTML === "") {
    favoritesDiv.innerHTML = `
      <div class="d-flex justify-content-center align-items-center" style="min-height:108px">
        <p class="text-secondary m-0 opacity-75" style="font-size:14px">
          No favorites yet
        </p>
      </div>`;
  }

  if (emergencyDiv.innerHTML === "") {
    emergencyDiv.innerHTML = `
      <div class="d-flex justify-content-center align-items-center" style="min-height:108px">
        <p class="text-secondary m-0 opacity-75" style="font-size:14px">
          No emergency contacts
        </p>
      </div>`;
  }

  if (ContactList.length === 0) {
    searchData.classList.add("d-none");
    noSearchData.classList.remove("d-none");
    noSearchData.classList.add("d-flex");
  } else {
    searchData.classList.remove("d-none");
    noSearchData.classList.remove("d-flex");
    noSearchData.classList.add("d-none");
  }
}

function deleteContact(index) {
  ContactList.splice(index, 1);
  localStorage.setItem("ContactList", JSON.stringify(ContactList));
  displayContacts();
}

function patchContact(index) {
  currentIndex = index;
  userFullName.value = ContactList[index].name;
  userPhoneNumber.value = ContactList[index].number;
  ((userEmail.value = ContactList[index].email),
    (userAddress.value = ContactList[index].address),
    (userGroup.value = ContactList[index].group),
    (userNotes.value = ContactList[index].notes),
    (userFavorite.checked = ContactList[index].favorite),
    (userEmergency.checked = ContactList[index].emergency));

  var modal = new bootstrap.Modal(document.getElementById("addContactModal"));
  modal.show();
}
function clearForm() {
  userFullName.value = "";
  ((userPhoneNumber.value = ""),
    (userEmail.value = ""),
    (userAddress.value = ""),
    (userGroup.value = ""),
    (userNotes.value = ""),
    (userFavorite.checked = false),
    (userEmergency.checked = false));
}
function toggleFavorite(index) {
  ContactList[index].favorite = !ContactList[index].favorite;

  localStorage.setItem("ContactList", JSON.stringify(ContactList));
  displayContacts();
}

function toggleEmergency(index) {
  ContactList[index].emergency = !ContactList[index].emergency;

  localStorage.setItem("ContactList", JSON.stringify(ContactList));
  displayContacts();
}

function searchContacts() {
    var searchValue = document.getElementById("search").value.toLowerCase();

    var divs = document.getElementById("contacts-divs");
    divs.innerHTML = "";

    for (var i = 0; i < ContactList.length; i++) {

        if (
            ContactList[i].name.toLowerCase().includes(searchValue) ||
            ContactList[i].number.includes(searchValue) ||
            ContactList[i].email.toLowerCase().includes(searchValue)
        ) {

    divs.innerHTML += `
                    <div class="col-lg-6">
                      <div class="contact-card shadowing">
                        <!-- Header -->
                        <div class="contact-top">
                          <div class="d-flex">
                            <div class="avatar" style="background-color: ${ContactList[i].color};">
                              ${ContactList[i].initials}
                              ${ContactList[i].favorite ? `
<span class="favorite-badge">
  <i class="fa-solid fa-star"></i>
</span>` : ""}

${ContactList[i].emergency ? `
<span class="emergency-badge">
  <i class="fa-solid fa-heart-pulse fa-xs"></i>
</span>` : ""}
                            </div>

                            <div class="ms-3">
                              <h5 class="mb-1"> ${ContactList[i].name}</h5>

                              <div class="small-info">
                                <i class="fa-solid fa-phone"></i>
                                ${ContactList[i].number}
                              </div>

                           
                            </div>
                          </div>
                             <div class="small-info">
                                <i class="fa-solid fa-envelope"></i>
                                ${ContactList[i].email}
                              </div>

                              <div class="small-info">
                                <i class="fa-solid fa-location-dot" style="background-color: #D1FAE4; color: #009866;"></i>
                                ${ContactList[i].address}
                              </div>
                        </div>

                        <!-- Tags -->

                        <div class="contact-tags">
                          <span class="tag work">${ContactList[i].group}</span>

                          <span class="tag emergency">
                            <i class="fa-solid fa-heart-pulse"></i>
                            Emergency
                          </span>
                        </div>

                        <!-- Footer -->

                        <div class="contact-footer">
                          <div>
<a href="tel:${ContactList[i].number}" class="ms-2 icon-btn phone">
  <i class="fa-solid fa-phone"></i>
</a>

<a href="mailto:${ContactList[i].email}" class="ms-3 icon-btn email">
  <i class="fa-solid fa-envelope"></i>
</a>
                          </div>

                          <div>
                            <button class="icon-btn fav" onclick="toggleFavorite(${i})">
                              <i class="fa-solid fa-star"></i>
                            </button>

                            <button class="icon-btn heart" onclick="toggleEmergency(${i})">
                              <i class="fa-solid fa-heart-pulse"></i>
                            </button>

                            <button class="icon-btn edit" onclick="patchContact(${i})">
                              <i class="fa-solid fa-pen"></i>
                            </button>

                            <button class="icon-btn delete" onclick="deleteContact(${i})">
                              <i class="fa-solid fa-trash"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>`;
        }
    }
}
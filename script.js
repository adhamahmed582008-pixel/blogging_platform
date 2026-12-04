// API URL for the blogs (i used jsonServer)
const BLOGS_API_URL = "http://localhost:3001/blogs";
// async let the function wait for the fetch to finish then return the result
// (server takes time to respond) so it does not block the rest of the code
// and let you use await
async function Blogs() {
    // try is to try use the code inside it if it fails it goes to catch and show the error
    try {
        // fetch is a function that takes a url and return a promise that resolve to the response of the request
        // await let the function wait for the fetch to finish then return the result
        // response is the answer from the server
        const response = await fetch(BLOGS_API_URL);
        // check if the response is ok if not show a message to the user and return an empty array
        if (!response.ok) {
            // add a <P> that contains the message to the user inside the homeResults element
            homeResults.innerHTML = "<p>Server error please try again</p>";
            // return empty array as there is no data to show
            return [];
        }
        // turn the response from json to js object then return it
        const data = await response.json();
        // return the data to the function that called it
        return data;
        // catch is to catch the error and show it to the user
    } catch (Error) {
        //
        console.log("Could not load blogs:", Error);
        // massage to the user that there is an error
        homeResults.innerHTML = "<p>Could not load blogs</p>";
        // return empty array as there is no data to show
        return [];
    }
}
// search function that takes blog the word the i'm searching for and the fields i want to search in it
function search(blog, searchQuery, searchFields) {
    // just store the searchQuery in a variable so i can use it later
    const Query = searchQuery;
    // return true if the searchQuery is empty so it shows all blogs
    if (!Query) {
        // blog is the one i'm looking for
        return true;
    }
    // some() method tests whether at least one element in the array passes the test implemented by the provided function. It returns a Boolean value.
    return searchFields.some((field) =>
        String(blog[field]).includes(Query),
    );
}

function matchesQuery(blog, query, fields) {
    const q = query;
    if (!q) return true;
    return fields.some((field) => String(blog[field]).includes(q));
}
// Loading screen
// get item by its id
// add event load
// setTimeout delays the event
// after time ends it add class hide
const loader = document.getElementById("loader");

window.addEventListener("load", function () {
    setTimeout(function () {
        loader.classList.add("hide");
    }, 1500);
});
/*
querySelector gets first element that apply to css selector
nav-links has a class called a nav-links and glowing_glorp is inside it and has a class called glowing_glorp so i target it
querySelectorAll target every item that match the selector
trace it it enters navbar from nav-links select li and not() gives exception to what is inside
sectionIds is an array that contains ids so you know which section during scrolling
*/
const glowing_glorp = document.querySelector(".nav-links .glowing_glorp");
const navItems = document.querySelectorAll(".nav-links li:not(.glowing_glorp)");
const sectionIds = ["hero", "why-Fcds-experience"];
/*
a function take list as a parameter so light goes to it
look for a by querySelector
`${}` is called template literal
.style.di = `${li.offset.di}px` style target css file di is the thing i want to get (offSetLeft) get the distance between it and its parent measured in px
width return with its content padding and border
*/
function moveglowing_glorp(li) {
    const a = li.querySelector("a");
    glowing_glorp.style.left = `${li.offsetLeft}px`;
    glowing_glorp.style.top = `${li.offsetTop}px`;
    glowing_glorp.style.width = `${a.offsetWidth}px`;
    glowing_glorp.style.height = `${a.offsetHeight}px`;
}
/*
function knows which item has a class active
querySelector target first link inside nav-links that has a class called active .parentElement return the found element to its parent as i need th li not the link inside
*/
function activeItem() {
    const active = document.querySelector(".nav-links a.active");
    return active ? active.parentElement : navItems[0];
}
/*
a function for updating navbar
*/
function updateActiveNav() {
    let currentId = "hero";
    sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section) currentId = id;
    });
    /*
        classList.button adds or removes class according to condition
        a.getAttribute("href") get herf inside a
        then compare with current id
        if true add class active else remove class active
        moveglowing_glorp(activeItem()) active the moving light by sending the result
        */
    navItems.forEach((li) => {
        const a = li.querySelector("a");
        a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
    });
    moveglowing_glorp(activeItem());
}
/*
to move light with mouse
i go over all navbar links then add event mouseenter so when mouse enter the area of navbar it can move the light
mouseleave let the light stay at the active place
*/
navItems.forEach((li) => {
    li.addEventListener("mouseenter", () => moveglowing_glorp(li));
    li.addEventListener("mouseleave", () => moveglowing_glorp(activeItem()));
});
// first time the navbar is set, and the scroll listener is added once (outside the forEach)
updateActiveNav();
window.addEventListener("scroll", updateActiveNav);
// making the upper progressbar
// get the progressbar by id
const progressbar = document.getElementById("progressbar");
// add an event for the whole page that target the scrolling
window.addEventListener("scroll", function () {
    // subtract whole pageHeight - webpageHeight
    const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;
    // record the height the user move inside page
    const scrollPosition = window.scrollY;
    // i want to know where user reached in the page in %
    const scrollPercentage = (scrollPosition / scrollHeight) * 100;
    // style control css using js so color moves when % change
    progressbar.style.width = `${scrollPercentage}%`;
});
// back to top button
const BackToTop = document.getElementById("back-to-top");
// add event so it appears and disappears
window.addEventListener("scroll", function () {
    // 300 measured in pixel (px)
    if (window.scrollY > 300) {
        // add class called show so button appears
        BackToTop.classList.add("show");
    } else {
        // remove class called show so button disappear
        BackToTop.classList.remove("show");
    }
});
// add event so when i click on it it returns me back to the top
BackToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
});
/* light and dark button (bonus) */
// get item by its id
const themeButton = document.getElementById("theme_button");

// localStorage save the change on user device only
//get item gets the value inside the string
// it is used as a key to store and get back the value from localstorage
const savedTheme = localStorage.getItem("theme");

// target the body then classes inside
// toggle add or remove classes
// the class that i am looking for is light-mode
// check if saved value === light
// apply light-mode
// remove light-mode
document.body.classList.toggle("light-mode", savedTheme === "light");
// add event occur when clicking
themeButton.addEventListener("click", function () {
    // each click change the page theme
    // as it look if class light-mode is found remove it
    // if not add it
    document.body.classList.toggle("light-mode");

    // contains check if it contains class or no
    // found === true
    // no === false
    const isLight = document.body.classList.contains("light-mode");
    // setItem store value inside localstorage
    // if value === true store light
    // false store dark
    if (isLight === true) {
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }
});

// Profile Elements

const profileButton = document.getElementById("profile-button");

const profileDrawer = document.getElementById("profile-drawer");

const profileOverlay = document.getElementById("profile-overlay");

const closeProfile = document.getElementById("close-profile");

// written by hala
document.addEventListener("DOMContentLoaded", () => {
    /* =========================================================
       1. Configuration & DOM References
       ========================================================= */
    // Local JSON file acting as the data source for user profiles & posts
    const USERS_API_URL = BLOGS_API_URL;

    // Theme toggle button (#theme_button is shared across pages)
    const themeButton = document.getElementById("theme_button");

    // Profile page containers & feedback elements
    const profilePage = document.getElementById("profile-page");
    const notFoundSection = document.getElementById("not-found-section");
    const statusMessage = document.getElementById("status-message");

    // Profile details & articles grid elements
    const nameEl = document.getElementById("profile-name");
    const usernameEl = document.getElementById("profile-username");
    const bioEl = document.getElementById("profile-bio");
    const locationEl = document.getElementById("profile-location");
    const avatarEl = document.getElementById("profile-avatar");
    const roleEl = document.getElementById("author-role");
    const postsCountEl = document.getElementById("author-posts-count");
    const postsGridEl = document.getElementById("user-posts");

    /* =========================================================
       3. Status Banners & Section Visibility Helpers
       ========================================================= */
    // Displays a "success" or "error" banner message above the profile view
    function showStatus(text, type = "success") {
        if (!statusMessage) return;
        statusMessage.textContent = text;
        statusMessage.className = `status-message ${type}`;
    }

    // Clears and hides the status banner
    function hideStatus() {
        if (!statusMessage) return;
        statusMessage.textContent = "";
        statusMessage.className = "status-message hidden";
    }

    // Shows the 404 section and hides the profile view
    function showNotFound(message = "Author or profile not found.") {
        if (profilePage) profilePage.classList.add("hidden");

        if (notFoundSection) {
            notFoundSection.classList.remove("hidden");
            const msgPara = notFoundSection.querySelector("p");
            if (msgPara) msgPara.textContent = message;
        }

        showStatus(message, "error");
    }

    // Shows the main profile view and hides the 404 section
    function showProfileView() {
        if (notFoundSection) notFoundSection.classList.add("hidden");
        if (profilePage) profilePage.classList.remove("hidden");
    }

    /* =========================================================
       4. Rendering User Articles (#user-posts)
       ========================================================= */
    function renderUserPosts(posts) {
        if (!postsGridEl) return;

        // Clear previous cards before rendering new user posts
        postsGridEl.innerHTML = "";

        const list = Array.isArray(posts) ? posts : [];
        if (postsCountEl) postsCountEl.textContent = String(list.length);

        if (list.length === 0) {
            postsGridEl.innerHTML = "<p>No articles published yet.</p>";
            return;
        }

        list.forEach((post) => {
            const card = document.createElement("article");
            card.className = "article-card";

            // Support common image property names; remove broken images gracefully
            const imgSrc = post.image || post.cover || post.thumbnail || "";
            if (imgSrc) {
                const img = document.createElement("img");
                img.src = imgSrc;
                img.alt = post.title || "Article cover";
                img.onerror = function () {
                    this.remove();
                };
                card.appendChild(img);
            }

            const title = document.createElement("h3");
            title.textContent = post.title || "Untitled Article";
            card.appendChild(title);

            postsGridEl.appendChild(card);
        });
    }

    /* =========================================================
       5. Rendering User Profile Data
       ========================================================= */
    function renderUserProfile(user) {
        showProfileView();

        const cleanHandle = (user.username || "").replace(/^@/, "");

        if (nameEl) nameEl.textContent = user.name || "Unknown User";
        if (usernameEl) usernameEl.textContent = cleanHandle ? `@${cleanHandle}` : "@username";
        if (bioEl) bioEl.textContent = user.bio || "";
        if (locationEl) locationEl.textContent = user.location || "";
        if (roleEl) roleEl.textContent = user.role || "Writer";

        // Only display avatar when a valid image URL is provided
        if (avatarEl) {
            const avatarUrl = user.avatar || "";
            if (avatarUrl) {
                avatarEl.src = avatarUrl;
                avatarEl.style.display = "block";
                avatarEl.onerror = function () {
                    this.style.display = "none";
                };
            } else {
                avatarEl.style.display = "none";
            }
        }

        renderUserPosts(user.posts || user.articles || []);
    }

    /* =========================================================
       6. Extracting Target Username from URL (?user= or #username)
       ========================================================= */
    function getSearchedUsername() {
        const params = new URLSearchParams(window.location.search);
        const queryUser = params.get("user") || params.get("username") || params.get("q");

        if (queryUser && queryUser.trim()) {
            return queryUser.trim().replace(/^@/, "");
        }

        const hashVal = window.location.hash.replace(/^#/, "").trim();
        const pageSections = [
            "profile-page",
            "articles-section",
            "author-details",
            "site-footer",
            "not-found-section",
            "hero",
            "why-Fcds-experience",
            "write-blog",
            "dashboard",
            "latest-blogs",
            "code-box",
        ];

        if (hashVal && !pageSections.includes(hashVal)) {
            return hashVal.replace(/^@/, "");
        }

        return "";
    }

    /* =========================================================
       7. Fetching User Data from API (./users.json) via fetch()
       ========================================================= */
    async function loadUserFromAPI() {
        // Run profile lookup only on pages that have the profile container
        window.loadProfile = loadUserFromAPI;
        if (!profilePage) return;

        const targetUser = getSearchedUsername().toLowerCase();

        if (!targetUser) {
            hideStatus();
            return;
        }

        try {
            const response = await fetch(USERS_API_URL);

            if (!response.ok) {
                throw new Error(`Failed to fetch users data (status ${response.status})`);
            }

            const users = await response.json();
            const user = Array.isArray(users)
                ? users.find((item) => (item.username || "").toLowerCase() === targetUser)
                : null;

            if (!user) {
                showNotFound(`User "@${targetUser}" was not found (404).`);
                return;
            }

            renderUserProfile(user);
            showStatus(`Loaded profile for @${user.username} successfully.`, "success");
        } catch (error) {
            showNotFound("Unable to load profile data. Please check your connection or users.json.");
        }
    }

    /* =========================================================
       8. Initialization
       ========================================================= */
    loadUserFromAPI();
    window.addEventListener("hashchange", loadUserFromAPI);
});

// Open Profile

profileButton.addEventListener("click", function (event) {
    // stop default actions
    event.preventDefault();
    // add class to open to item called profileDrawer
    profileDrawer.classList.add("open");
    // attribute .hidden hide item when it is true
    // so false shows the item
    profileOverlay.hidden = false;
    // load the user from the url (?user=name) into the drawer
    if (window.loadProfile) {
        window.loadProfile();
    }
});

// Close Profile

function hideProfile() {
    // remove is the opposite of add so it removes the class open from profileDrawer
    profileDrawer.classList.remove("open");
    //  attribute .hidden hide item when it is true
    // so true hide the item
    profileOverlay.hidden = true;
}

// when click on x active function hide profile

closeProfile.addEventListener("click", hideProfile);

// when clicking outside profile also hide profile

profileOverlay.addEventListener("click", hideProfile);

// get item by its id

const greeting = document.getElementById("dynamic-greeting");
// new date () create an item containing the date and time at this moment
// .getHours() return time in us and uk type 24 hours day
const currentHour = new Date().getHours();

if (currentHour >= 5 && currentHour < 12) {
    greeting.textContent = "Good morning, developers";
} else if (currentHour >= 12 && currentHour < 17) {
    greeting.textContent = "Good afternoon, developers";
} else {
    greeting.textContent = "Good evening, developers";
}

const typingElement = document.getElementById("typing-text");
if (typingElement) {
    const text = typingElement.textContent.trim();
    let index = 0;
    typingElement.textContent = "";
    const time = setInterval(function () {
        if (index < text.length) {
            typingElement.textContent += text[index];
            index++;
        } else {
            clearInterval(time);
        }
    }, 100);
}

const copyButton = document.getElementById("copy-code-btn");
const codeSnippet = document.getElementById("code-snippet");

if (copyButton && codeSnippet) {
    copyButton.addEventListener("click", function () {
        navigator.clipboard
            .writeText(codeSnippet.textContent)
            .then(function () {
                copyButton.textContent = "Copied!";
                setTimeout(function () {
                    copyButton.textContent = "Copy";
                }, 2000);
            })
            .catch(function () {
                copyButton.textContent = "Failed";
                setTimeout(function () {
                    copyButton.textContent = "Copy";
                }, 2000);
            });
    });
}

function renderList(container, blogs, emptyText) {
    container.innerHTML = "";

    if (blogs.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = emptyText;
        container.appendChild(empty);
        return;
    }

    blogs.forEach((blog) => {
        const card = document.createElement("article");
        card.className = "article-card";

        const title = document.createElement("h3");
        title.textContent = blog.title;

        const meta = document.createElement("p");
        meta.textContent = `${blog.username} . ${blog.tag}`;

        const excerpt = document.createElement("p");
        excerpt.textContent =
            blog.content.length > 120
                ? blog.content.slice(0, 120) + "..."
                : blog.content;

        // delete button (stopPropagation so clicking it does not open the blog)
        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "delete-blog-btn";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            deleteBlog(blog, card);
        });

        card.append(title, meta, excerpt, deleteBtn);
        card.addEventListener("click", () => openBlog(blog));
        container.appendChild(card);
    });
}
async function renderHome() {
    const allBlogs = await Blogs();
    const blogs = allBlogs.filter((b) =>
        matchesQuery(b, homeSearch.value, ["username", "tag"]),
    );
    renderList(homeResults, blogs, "No blogs found.");
}

// delete a blog: ask first, then send DELETE to json-server and remove the card
async function deleteBlog(blog, card) {
    const sure = confirm(
        `Are you sure you want to delete "${blog.title}" by ${blog.username}?`,
    );
    if (!sure) return;

    try {
        const res = await fetch(`${BLOGS_API_URL}/${blog.id}`, { method: "DELETE" });
        if (!res.ok) throw new Error("Server error " + res.status);

        card.remove();
        if (!homeResults.querySelector(".article-card")) {
            homeResults.innerHTML = "<p>No blogs found.</p>";
        }
        updateBlogsCount();
    } catch (err) {
        console.error("Could not delete blog:", err);
        alert("Could not delete the blog. Try again.");
    }
}

// count all blogs from the server (json file) and show it in the dashboard
async function updateBlogsCount() {
    try {
        const res = await fetch(BLOGS_API_URL);
        if (!res.ok) throw new Error("Server error " + res.status);
        const blogs = await res.json();
        blogsCount.textContent = blogs.length;
    } catch (err) {
        console.error("Could not count blogs:", err);
    }
}

function showBlogs(event) {
    if (event) event.preventDefault();
    writeSection.hidden = true;
    codeBox.classList.add("hidden");
    latestBlogs.hidden = false;
    renderHome();
    latestBlogs.scrollIntoView({ behavior: "smooth" });
}

//  username or tag
// get item by its id then store it in a variable

const homeSearch = document.getElementById("home-search-input");
const homeResults = document.getElementById("home-search-results");

// get item by its id then store it in a variable
const latestBlogs = document.getElementById("latest-blogs");
const writeSection = document.getElementById("write-blog");

function showWriteForm(event) {
    if (event) event.preventDefault();
    latestBlogs.hidden = true;
    codeBox.classList.remove("hidden");
    writeSection.hidden = false;
    writeSection.scrollIntoView({ behavior: "smooth" });
}
/*
get  a lot of elements by their id then add event click to them so when user click on them it calls the function showBlogs or showWriteForm
*/
document
    .getElementById("see-blogs-button")
    .addEventListener("click", showBlogs);
document.getElementById("nav-blogs").addEventListener("click", showBlogs);
document
    .getElementById("write-blog-button")
    .addEventListener("click", showWriteForm);
document.getElementById("nav-write").addEventListener("click", showWriteForm);

// Writing form for blogs
// get item by its id then store it in a variable
/*
add event submit to the form so when user click on publish it calls the function that takes an event as a parameter
preventDefault() prevent the default action of the event
get the value of the title, username, tag and content then trim it to remove any spaces before or after the text
check if any of the fields is empty then show a message to fill in every field
*/
const blogForm = document.getElementById("blog-form");
const formMessage = document.getElementById("blog-form-message");
blogForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const title = document.getElementById("blog-title").value.trim();
    const username = document.getElementById("blog-username").value.trim();
    const tag = document.getElementById("blog-tag").value.trim().toLowerCase();
    const content = document.getElementById("blog-content").value.trim();
    const name = document.getElementById("blog-name").value.trim();
    const bio = document.getElementById("blog-bio").value.trim();
    const userLocation = document.getElementById("blog-location").value.trim();
    const role = document.getElementById("blog-role").value.trim();
    const avatar = document.getElementById("blog-avatar").value.trim();

    if (!title || !username || !tag || !content || !name) {
        formMessage.textContent = "Please fill in every required field.";
        return;
    }

    const res = await fetch(BLOGS_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            title, username, tag, content,
            name, bio, location: userLocation, role, avatar,
            posts: [{ title, image: "" }],
        }),
    });

    if (!res.ok) {
        formMessage.textContent = "Something went wrong, try again.";
        return;
    }

    formMessage.textContent = "Blog published!";
    blogForm.reset();
    updateBlogsCount();
    showBlogs();
});
// Dashboard Elements

const dashboard = document.getElementById("dashboard");
const dashboardButton = document.getElementById("nav-dashboard");
const closeDashboard = document.getElementById("close-dashboard");

const usersCount = document.getElementById("users-count");
const blogsCount = document.getElementById("blogs-count");

const closeWrite = document.getElementById("close-write");

// Show Dashboard

dashboardButton.addEventListener("click", function (event) {
    event.preventDefault();

    writeSection.hidden = true;
    latestBlogs.hidden = true;
    dashboard.hidden = false;
    updateBlogsCount();

    dashboard.scrollIntoView({ behavior: "smooth" });
});

// Close Dashboard

closeDashboard.addEventListener("click", function () {
    dashboard.hidden = true;
});

// Close Write a Blog

closeWrite.addEventListener("click", function () {
    writeSection.hidden = true;
});

const codeBox = document.getElementById("code-box");
const blogModal = document.getElementById("blog-modal");
const modalTitle = document.getElementById("modal-title");
const modalMeta = document.getElementById("modal-meta");
const modalContent = document.getElementById("modal-content");
const closeBlogModal = document.getElementById("close-blog-modal");
const closeLatest = document.getElementById("close-latest");

function openBlog(blog) {
    modalTitle.textContent = blog.title;
    modalMeta.textContent = `${blog.username} . ${blog.tag}`;
    modalContent.textContent = blog.content;
    blogModal.classList.remove("hidden");
}

closeBlogModal.addEventListener("click", () =>
    blogModal.classList.add("hidden"),
);
blogModal.addEventListener("click", (e) => {
    if (e.target === blogModal) blogModal.classList.add("hidden");
});

closeLatest.addEventListener("click", () => {
    latestBlogs.hidden = true;
    codeBox.classList.remove("hidden");
});

homeSearch.addEventListener("input", renderHome);

updateBlogsCount();
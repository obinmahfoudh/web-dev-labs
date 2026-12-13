// Console test 
const Name = "Ada";
let labsCompleted = 6;
let isEnrolled = false;
labsCompleted = labsCompleted + 1;
console.log(`${name} has completed ${labsCompleted} labs.`);

// Dark mode settings
type Theme = "light" | "dark";
function getStoredTheme(): Theme{
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
}

// Like button stuff
const likeBtn = document.querySelector<HTMLButtonElement>("#like-btn");
const likeMessage = document.querySelector("#like-message")
const likeCount = document.querySelector<HTMLParagraphElement>("#like-count");;

const LikeCounter = {
    likes: Number(localStorage.getItem("likes")) || 0,
    increment(): void {
        this.likes = this.likes + 1;
        localStorage.setItem("likes", this.likes.toString());
        this.updateLikeDisplay();
    },
    render(): void{
        likeCount!.textContent = `${this.likes} likes`
    },
    updateLikeDisplay(): void {
        this.render()
        if(likeMessage){
            if (this.likes >= 10) {
            likeMessage.textContent = "Wow, thanks for all the likes!";
            } else if (this.likes >= 5) {
            likeMessage.textContent = "Glad you like it!";
            } else {
            likeMessage.textContent = "";
            }
        }
    }
}

if (likeBtn && likeCount) {
    LikeCounter.updateLikeDisplay()
}

if (likeBtn && likeCount) {
    likeBtn.addEventListener("click", function() {
    LikeCounter.increment();
});
} else {
    console.warn("Like button or count element missing from the page");
}


// Dark mode stuff
function applyTheme(theme: Theme): void {
    document.body.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
}
applyTheme(getStoredTheme());

const themeBtn = document.querySelector("#theme-btn");
themeBtn!.addEventListener("click", function applyStoredTheme() {
    const nextTheme: Theme = getStoredTheme() === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
});

// Make list
const goals: string[] = ["HTML", "CSS", "JavaScript"];
const goalsList = document.querySelector("#goals-list");
goals.forEach(function(goal: string) {
    const item = document.createElement("li");
    item.textContent = goal;
    goalsList!.appendChild(item);
});

// location stuff
interface UserLocation{
    latitude: number;
    longitude: number;
    accuracy?: number;
}
type PartialLocation = Partial<UserLocation>;
type FixedLocation = Readonly<Required<UserLocation>>;

const locationBtn = document.querySelector("#location-btn");
const locationDisplay = document.querySelector("#location-display");
locationBtn!.addEventListener("click", function() {
    if (!("geolocation" in navigator)) {
        locationDisplay!.textContent =
        "Geolocation isn't supported.";
        return;
    }
    navigator.geolocation.getCurrentPosition(function(position) {
        const here: UserLocation = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
        };
        locationDisplay!.textContent =
        `You're near ${here.latitude.toFixed(2)}, ${here.longitude.toFixed(2)}`;
        }, function(error){});
    })

function demoPartialLocation(): void{
    const empty: PartialLocation= {};
    console.log(empty);
    console.log("PartialLocation with no properties at all is valid: {}");
}
function demoFixedLocation(): void {
    const fixed: FixedLocation= {
        latitude: 41.88,
        longitude: -87.63,
        accuracy: 10,
    };
    //fixed.latitude= 50;
    console.log(fixed);
    console.log("FixedLocation value (read-only, all three properties guaranteed present): 41.88 -87.63 10");
}
demoPartialLocation();
demoFixedLocation();
// async greeting
function getGreetingAfterDelay() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve("Hello from the future!");
        }, 800);
    });
}

async function showGreeting() {
    const message = await getGreetingAfterDelay();
    console.log(message);
}
showGreeting();

// API get fact
interface CatFact {
    fact: string;
    length: number;
}
const factBtn = document.querySelector("#fact-btn");
const factDisplay = document.querySelector("#fact-display");
async function loadFact(): Promise<void> {
    if (factDisplay){
    factDisplay.textContent = "Loading...";
    try {
        const response = await fetch("https://catfact.ninja/fact");
        if (!response.ok) {
            throw new Error("Server responded with an error");
        }
        const data = (await response.json()) as CatFact;
        factDisplay.textContent = data.fact;
        } catch (error) {
            factDisplay.textContent = "Couldn't load a fact right now. Try again.";
            console.error(error);
        }
    }
}
factBtn!.addEventListener("click", loadFact);

// Using type T instead of any tests
function saveToStorage<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
}

function loadFromStorage<T>(key: string): T | null {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
}

const catFact: CatFact = {
    fact : "Test fact",
    length: 5
}
saveToStorage<CatFact>("lastFact", catFact)
saveToStorage<number>("likes", 5) 

console.log(loadFromStorage("lastFact"))
console.log(loadFromStorage("likes")
)

function formatLikes(value: number | string): string{
    if(typeof value === "string"){
        return `${parseInt(value, 10)} likes`;
    }
    return `${value} likes`;
}
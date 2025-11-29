document.getElementById("showMessageBtn").addEventListener("click", function () {
    document.getElementById("secretMessage").classList.toggle("hidden");
});

// Toggle gallery visibility (animated)
var toggleBtn = document.getElementById("toggleGalleryBtn");
var gallery = document.getElementById("gallery");
if (toggleBtn && gallery) {
    toggleBtn.addEventListener("click", function () {
        var isCollapsed = gallery.classList.toggle("collapsed");
        // Update button text and accessibility state
        if (isCollapsed) {
            toggleBtn.textContent = "Show Photos";
            toggleBtn.setAttribute('aria-expanded', 'false');
        } else {
            toggleBtn.textContent = "Hide Photos";
            toggleBtn.setAttribute('aria-expanded', 'true');
        }
    });
}

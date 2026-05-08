<div>
    <!-- It is never too late to be what you might have been. - George Eliot -->
    <script>
function editCourse(id, title, desc, duration, languages, category) {
    document.getElementById('createForm').style.display = 'none';
    document.getElementById('editForm').style.display = 'block';
    document.getElementById('edit_title').value = title;
    document.getElementById('edit_description').value = desc;
    document.getElementById('edit_duration').value = duration;
    document.getElementById('edit_languages').value = languages;
    document.getElementById('edit_category').value = category;
    document.getElementById('editFormElement').action = "/instructor/courses/" + id;
    window.scrollTo(0, 0);
}

function cancelEdit() {
    document.getElementById('editForm').style.display = 'none';
    document.getElementById('createForm').style.display = 'block';
}

function showCreateForm() {
    document.getElementById('createForm').style.display = 'block';
    document.getElementById('editForm').style.display = 'none';
    window.scrollTo(0, 0);
}
</script>

</div>

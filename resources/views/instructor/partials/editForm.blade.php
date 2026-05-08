
    <!-- Breathing in, I calm body and mind. Breathing out, I smile. - Thich Nhat Hanh -->
    <div id="editForm" style="display:none;">
    <h2 class="form-title">✏️ Edit Course</h2>

    <form id="editFormElement" method="POST" enctype="multipart/form-data">
        @csrf
        @method('PUT')

        <div class="form-group">
            <label>Course Title *</label>
            <input type="text" name="course_title" id="edit_title" required>
        </div>

        <div class="form-group">
            <label>Description *</label>
            <textarea name="course_description" id="edit_description" required></textarea>
        </div>

        <div class="form-group">
            <label>Category *</label>
            <select name="category_id" id="edit_category" required>
                <option value="">Select Category</option>
                @foreach($categories as $cat)
                    <option value="{{ $cat->category_id }}">{{ $cat->category_name }}</option>
                @endforeach
            </select>
        </div>

        <div class="form-group">
            <label>Duration (Hours)</label>
            <input type="number" name="duration_hours" id="edit_duration" min="0">
        </div>

        <div class="form-group">
            <label>Languages</label>
            <input type="text" name="languages" id="edit_languages">
        </div>

        <div class="form-buttons">
            <button type="submit" class="btn-submit">Update Course</button>
            <button type="button" onclick="cancelEdit()" class="btn-cancel">Cancel</button>
        </div>
    </form>
</div>



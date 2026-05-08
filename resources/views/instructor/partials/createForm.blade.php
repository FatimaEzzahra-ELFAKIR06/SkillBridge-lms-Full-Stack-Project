
    <!-- It always seems impossible until it is done. - Nelson Mandela -->

    <div id="createForm">
    <h2 class="form-title">➕ Create New Course</h2>

    <form action="{{ route('instructor.store') }}" method="POST" enctype="multipart/form-data">
        @csrf
        <div class="form-group">
            <label>Course Title *</label>
            <input type="text" name="course_title" id="create_title" required>
        </div>

        <div class="form-group">
            <label>Description *</label>
            <textarea name="course_description" id="create_description" required></textarea>
        </div>

        <div class="form-group">
            <label>Category *</label>
            <select name="category_id" id="create_category" required>
                <option value="">Select Category</option>
                @foreach($categories as $cat)
                    <option value="{{ $cat->category_id }}">{{ $cat->category_name }}</option>
                @endforeach
            </select>
        </div>

        <div class="form-group">
            <label>Duration (Hours)</label>
            <input type="number" name="duration_hours" id="create_duration" min="0">
        </div>

        <div class="form-group">
            <label>Languages</label>
            <input type="text" name="languages" id="create_languages" placeholder="e.g., English, French">
        </div>

        <div class="form-group">
            <label>Course Image</label>
            <input type="file" name="image" accept="image/*">
        </div>

        <div class="form-buttons">
            <button type="submit" class="btn-submit">Create Course</button>
            <button type="reset" class="btn-cancel">Clear</button>
        </div>
    </form>

</div>


    <!-- Do what you can, with what you have, where you are. - Theodore Roosevelt -->
    <div class="courses-section">
    <h2 class="section-title">📚 My Courses</h2>

    @if(count($courses) > 0)
        <div class="courses-grid">
            @foreach($courses as $course)
                <div class="course-item">
                    <div class="course-title">{{ $course->course_title }}</div>
                    <div class="course-meta">
                        <span>📁 {{ $course->category->category_name ?? 'N/A' }}</span>
                        <span>⏱️ {{ $course->duration_hours ?? '-' }} hrs</span>
                        <span>💰 ${{ $course->price ?? 'Free' }}</span>
                        <span class="status-badge status-{{ strtolower($course->status) }}">
                            {{ ucfirst($course->status) }}
                        </span>
                    </div>
                    <p class="text-gray-600 mb-2">{{ Str::limit($course->course_description, 80) }}</p>
                    <div class="course-actions">
                        <button
                            onclick="editCourse(
                                {{ $course->course_id }},
                                {!! json_encode($course->course_title) !!},
                                {!! json_encode($course->course_description) !!},
                                {{ $course->duration_hours ?? 0 }},
                                {!! json_encode($course->languages) !!},
                                {{ $course->category_id ?? 0 }}
                            )"
                            class="btn btn-small btn-edit">
                            Edit
                        </button>

                        <form action="{{ route('instructor.destroy', $course->course_id) }}" method="POST" style="display:inline;">
                            @csrf
                            @method('DELETE')
                            <button type="submit" class="btn btn-small btn-delete" onclick="return confirm('Delete this course?')">Delete</button>
                        </form>
                    </div>
                </div>
            @endforeach
        </div>
    @else
        <div class="empty-state">
            <h3>No courses yet</h3>
            <p>Click "New Course" to create your first course!</p>
        </div>
    @endif


</div>

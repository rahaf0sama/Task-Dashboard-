  $(document).ready(function() {
        let tasks = [];
        let filter = 'all';
        let searchQuery = '';

        $('#new-task').keypress(function(e) {
            if (e.which === 13 && $(this).val().trim() !== '') {
                tasks.push({ id: Date.now(), text: $(this).val(), completed: false });
                $(this).val('');
                renderTasks();
            }
        });

        $(document).on('click', '.delete-btn', function() {
            let id = $(this).closest('li').data('id');
            tasks = tasks.filter(t => t.id !== id);
            renderTasks();
        });

        $(document).on('change', '.toggle-task', function() {
            let id = $(this).closest('li').data('id');
            let task = tasks.find(t => t.id === id);
            task.completed = !task.completed;
            renderTasks();
        });

        $('#search-task').on('input', function() {
            searchQuery = $(this).val().toLowerCase();
            renderTasks();
        });

        $('.filter-btn').click(function() {
            filter = $(this).data('filter');
            $('.filter-btn').removeClass('active');
            $(this).addClass('active');
            renderTasks();
        });

        function renderTasks() {
            let filteredTasks = tasks.filter(t => {
                let matchesSearch = t.text.toLowerCase().includes(searchQuery);
                let matchesFilter = (filter === 'all') || (filter === 'active' && !t.completed) || (filter === 'completed' && t.completed);
                return matchesSearch && matchesFilter;
            });

            $('#task-list').empty();
            filteredTasks.forEach(t => {
                $('#task-list').append(`
                    <li class="task-item ${t.completed ? 'completed' : ''}" data-id="${t.id}">
                        <input type="checkbox" class="toggle-task checkbox-custom" ${t.completed ? 'checked' : ''}>
                        <span contenteditable="true" class="edit-text">${t.text}</span>
                        <span class="delete-btn">✕</span>
                    </li>
                `);
            });
            updateStats();
        }

        function updateStats() {
            $('#stat-total').text('Total: ' + tasks.length);
            $('#stat-completed').text('Completed: ' + tasks.filter(t => t.completed).length);
        }

        $("#task-list").sortable({
            update: function(event, ui) {
                let newOrder = [];
                $('.task-item').each(function() {
                    let id = $(this).data('id');
                    newOrder.push(tasks.find(t => t.id === id));
                });
                tasks = newOrder;
            }
        });
    });
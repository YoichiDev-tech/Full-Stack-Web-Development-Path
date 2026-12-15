$(document).ready(function () {

    // select the task list
    const $taskList = $("#task-list");

    let currentFilter = "all";


    // update task counters
    function updateTaskSummary() {

        const totalTasks = $taskList.children(".task-item").length;

        const completedTasks = $taskList.children(".is-completed").length;

        const remainingTasks = totalTasks - completedTasks;

        $("#task-count").text(`${totalTasks} tasks`);

        $("#remaining-count").text(`${remainingTasks} remaining`);

        $("#empty-state").toggle(totalTasks === 0);
    }


    // apply task filters
    function applyFilter() {

        $taskList.children(".task-item").each(function () {

            const isCompleted = $(this).hasClass("is-completed");

            const shouldShow =
                currentFilter === "all" ||
                (currentFilter === "active" && !isCompleted) ||
                (currentFilter === "completed" && isCompleted);

            $(this).toggle(shouldShow);

        });

    }


    // add a new task
    $("#task-form").on("submit", function (event) {

        event.preventDefault();

        const taskText = $("#task-input").val().trim();

        if (taskText === "") return;


        // create the task elements
        const $task = $("<li>", {
            class: "task-item"
        });

        const $label = $("<label>", {
            class: "task-content"
        });

        const $checkbox = $("<input>", {
            type: "checkbox",
            class: "task-checkbox"
        });

        const $text = $("<span>").text(taskText);

        const $deleteButton = $("<button>", {
            class: "delete-task",
            text: "×",
            "aria-label": "Delete task"
        });


        // assemble the task
        $label.append($checkbox, $text);

        $task.append($label, $deleteButton);

        $task.hide();

        $taskList.append($task);

        $task.slideDown(200);

        $("#task-input").val("");

        updateTaskSummary();

        applyFilter();

    });


    // mark tasks as completed or active
    $taskList.on("change", ".task-checkbox", function () {

        const $task = $(this).closest(".task-item");

        $task.toggleClass("is-completed", this.checked);

        updateTaskSummary();

        applyFilter();

    });


    // delete individual tasks
    $taskList.on("click", ".delete-task", function () {

        $(this).closest(".task-item").slideUp(200, function () {

            $(this).remove();

            updateTaskSummary();

        });

    });


    // filter tasks
    $(".filter-btn").on("click", function () {

        currentFilter = $(this).data("filter");

        $(".filter-btn")
            .removeClass("active")
            .attr("aria-pressed", "false");

        $(this)
            .addClass("active")
            .attr("aria-pressed", "true");

        applyFilter();

    });


    // remove all completed tasks
    $("#clear-completed").on("click", function () {

        $taskList.children(".is-completed").slideUp(200, function () {

            $(this).remove();

            updateTaskSummary();

        });

    });


    // initialise the interface
    updateTaskSummary();

});
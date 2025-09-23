

// A $( document ).ready() block.
$( document ).ready(function() {
      renderListTasks()
});

$("#saveTask").click(function () {
    var taskValue = $(".taskInput").val();

    if (taskValue.length == 0) {

        $("#alert").removeClass('d-none')
        setTimeout(() => {
            $("#alert").addClass('d-none')
        }, "2000");


    } else {
        var tasksValues = [localStorage.getItem('tasks')]
        tasksValues.push(taskValue)
        localStorage.setItem('tasks', tasksValues);

    renderListTasks()
    $.notify("Tarea Guardada", "success");

    }


});
function removeItem(index) {
    
    //Obtenr la informacionde cache
    var listTasks = localStorage.getItem('tasks').split(',')
    // Eliminar el Item de la cache
    listTasks.splice(index, 1)

    //Volver a guardar la informacion en la cache
    localStorage.removeItem('tasks')
    localStorage.setItem('tasks', listTasks)
    renderListTasks()
    $.notify("Tarea Eliminada!", "error");

}
function renderListTasks() {
    var listTasks = localStorage.getItem('tasks').split(',')

    var htmlList = "<ul Class='list-group text-left'>";
    listTasks.forEach(function (task, index) {
        htmlList += "<li class='list-group-item'>" + task;
        htmlList += "<button type='button' onClick='removeItem(" + index + ")' class='btn btn-warning ms-3'>Eliminar</button>"
        htmlList += "</li>";

    });
    htmlList += "</li>";

    $("#listContainer").html(htmlList)

}

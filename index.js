let empleados = [];

function Empleado(legajo, nombre, apellido, fechaNacimiento, cargo) {
  this.legajo = legajo;
  this.nombre = nombre;
  this.apellido = apellido;
  this.fechaNacimiento = fechaNacimiento;
  this.cargo = cargo;
}

function agregarEmpleado() {
  let legajo = document.getElementById("txtLegajo").value;
  let nombre = document.getElementById("txtNombre").value;
  let apellido = document.getElementById("txtApellido").value;
  let fechaNacimiento = document.getElementById("txtFechaNacimiento").value;
  let cargo = document.getElementById("txtCargo").value;

  let empleado = new Empleado(legajo, nombre, apellido, fechaNacimiento, cargo);
  empleados.push(empleado);

  // Mostrar mensaje de confirmación con los datos del empleado
  let mensaje = "Empleado agregado exitosamente!\n\n";
  mensaje = mensaje + "Datos del empleado:\n";
  mensaje = mensaje + "----------------\n";
  mensaje = mensaje + "Nombre: " + nombre + "\n";
  mensaje = mensaje + "Apellido: " + apellido + "\n";
  mensaje = mensaje + "Cargo: " + cargo;

  alert(mensaje);

  limpiarFormulario();
}

function mostrarEmpleados() {
  // Si no hay empleados, mostrar mensaje y terminar la función
  if (empleados.length === 0) {
    alert("No hay empleados registrados.");
    return;
  }

  // Crear una variable para guardar todo el texto
  let listado = "LISTADO DE EMPLEADOS\n\n";

  // Recorrer cada empleado del array
  for (let empleado of empleados) {
    // Por cada empleado, agregar sus datos al listado
    listado = listado + "----------------\n";
    listado = listado + "Legajo: " + empleado.legajo + "\n";
    listado = listado + "Nombre: " + empleado.nombre + "\n";
    listado = listado + "Apellido: " + empleado.apellido + "\n";
    listado =
      listado + "Fecha de Nacimiento: " + empleado.fechaNacimiento + "\n";
    listado = listado + "Cargo: " + empleado.cargo + "\n";
    listado = listado + "----------------\n\n";
  }

  // Mostrar el listado completo
  alert(listado);
}

function limpiarFormulario() {
  document.getElementById("txtLegajo").value = "";
  document.getElementById("txtNombre").value = "";
  document.getElementById("txtApellido").value = "";
  document.getElementById("txtFechaNacimiento").value = "";
  document.getElementById("txtCargo").value = "";
}

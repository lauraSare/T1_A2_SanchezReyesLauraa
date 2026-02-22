<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const alumnos = ref(JSON.parse(localStorage.getItem('alumnos') || '[]'));

const eliminarAlumno = (index) => {
  alumnos.value.splice(index, 1);
  localStorage.setItem('alumnos', JSON.stringify(alumnos.value));
};
</script>

<template>
  <div class="container mt-4 mb-5">
    <h2 class="text-center mb-4" style="color: white;">Listado de Alumnos Inscritos</h2>

    <div class="mb-3 text-end">
      <button @click="router.push('/')" class="btn btn-success">+ Inscribir Alumno</button>
    </div>

    <p v-if="alumnos.length === 0" class="text-center text-white">No hay alumnos inscritos aún.</p>

    <div v-else class="table-responsive">
      <table class="table table-striped table-bordered table-hover shadow">
        <thead class="table-primary">
          <tr>
            <th>#</th>
            <th>No. Control</th>
            <th>Nombre</th>
            <th>Edad</th>
            <th>Semestre</th>
            <th>Carrera</th>
            <th>Email</th>
            <th>Teléfono</th>
            <th>Materias</th>
            <th>Especialidad</th>
            <th>Actividades</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(alumno, index) in alumnos" :key="index">
            <td>{{ index + 1 }}</td>
            <td>{{ alumno.numeroControl }}</td>
            <td>{{ alumno.nombre }}</td>
            <td>{{ alumno.edad }}</td>
            <td>{{ alumno.semestre }}°</td>
            <td>{{ alumno.carrera }}</td>
            <td>{{ alumno.email }}</td>
            <td>{{ alumno.telefono }}</td>
            <td>
              <ul class="mb-0 ps-3">
                <li v-for="(materia, i) in alumno.materias" :key="i">{{ materia }}</li>
              </ul>
            </td>
            <td>
              <ul class="mb-0 ps-3">
                <li v-for="(esp, i) in alumno.especialidad" :key="i">{{ esp }}</li>
              </ul>
            </td>
            <td>
              <ul class="mb-0 ps-3">
                <li v-for="(act, i) in alumno.actividades" :key="i">{{ act }}</li>
              </ul>
            </td>
            <td>
              <button @click="eliminarAlumno(index)" class="btn btn-danger btn-sm">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
</style>
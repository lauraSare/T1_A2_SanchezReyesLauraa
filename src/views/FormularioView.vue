<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const numeroControl = ref('');
const nombre = ref('');
const edad = ref('');
const semestre = ref('');
const carrera = ref('');
const materiasSeleccionadas = ref([]);
const especialidadSeleccionadas = ref([]);
const actividadesSeleccionadas = ref([]);
const email = ref('');
const telefono = ref('');

const materiasPorSemestre = {
  '1': ['Cálculo Diferencial', 'Fundamentos de Investigación', 'Matemáticas Discretas', 'Fundamentos de Programación', 'Taller de Ética', 'Taller de Administración'],
  '2': ['Probabilidad y Estadística', 'Álgebra Lineal', 'Química', 'Contabilidad Financiera', 'Programación Orientada a Objetos', 'Cálculo Integral'],
  '3': ['Investigación de Operaciones', 'Física General', 'Desarrollo Sustentable', 'Cultura Empresarial', 'Estructura de Datos', 'Cálculo Vectorial'],
  '4': ['Principios Eléctricos y Aplicaciones', 'Fundamentos de Base de Datos', 'Tópicos Avanzados de Programación', 'Métodos Numéricos', 'Ecuaciones Diferenciales', 'Simulación'],
  '5': ['Fundamentos de Ingeniería de Software', 'Arquitectura de Computadoras', 'Graficación', 'Taller de Base de Datos', 'Fundamentos de Telecomunicaciones', 'Sistemas Operativos'],
  '6': ['Lenguajes y Autómatas I', 'Lenguajes de Interfaz', 'Ingeniería de Software', 'Taller de Sistemas Operativos', 'Administración de Base de Datos', 'Redes de Computadoras'],
  '7': ['Taller de Investigación I', 'Sistemas Programables', 'Programación Web', 'Conmutación y Enrutamiento de Redes de Datos', 'Lenguajes y Autómatas II'],
  '8': ['Administración de Redes', 'Gestión de Proyectos de Software', 'Programación Lógica y Funcional'],
  '9': ['Interfaz y Experiencia de Usuario', 'Inteligencia Artificial'],
};

const especialidades = [
  'Tópicos Selectos de Programación Web',
  'Internet de los Sentidos',
  'Programación Lógica y Funcional',
  'Inteligencia Artificial',
  'Programación Web'
];

const actividades = ['Voleibol', 'Fútbol', 'Basquetbol', 'Salidas Deportivas Foráneas'];

const materiasActuales = ref([]);

const actualizarMaterias = () => {
  materiasSeleccionadas.value = [];
  materiasActuales.value = materiasPorSemestre[semestre.value] || [];
};

const guardarAlumno = () => {
  const alumnos = JSON.parse(localStorage.getItem('alumnos') || '[]');
  alumnos.push({
    numeroControl: numeroControl.value,
    nombre: nombre.value,
    edad: edad.value,
    semestre: semestre.value,
    carrera: carrera.value,
    materias: materiasSeleccionadas.value,
    especialidad: especialidadSeleccionadas.value,
    actividades: actividadesSeleccionadas.value,
    email: email.value,
    telefono: telefono.value
  });
  localStorage.setItem('alumnos', JSON.stringify(alumnos));
  router.push('/listado');
};
</script>

<template>
  <div class="container mt-4 mb-5">
    <h2 class="text-center mb-4" style="color: white;">
      Formulario de Inscripción — Tecnológico Superior de Jerez
    </h2>

    <form @submit.prevent="guardarAlumno" class="card p-4 shadow">

      <h5>Datos Personales</h5>
      <hr>
      <div class="row mb-3">
        <div class="col-md-6">
          <label class="form-label">Número de Control</label>
          <input v-model="numeroControl" type="text" class="form-control" placeholder="Ej. 22230001" required />
        </div>
        <div class="col-md-6">
          <label class="form-label">Nombre Completo</label>
          <input v-model="nombre" type="text" class="form-control" placeholder="Nombre(s) Apellido Apellido" required />
        </div>
      </div>

      <div class="row mb-3">
        <div class="col-md-3">
          <label class="form-label">Edad</label>
          <input v-model="edad" type="number" class="form-control" min="17" max="40" required />
        </div>
        <div class="col-md-4">
          <label class="form-label">Semestre</label>
          <select v-model="semestre" class="form-select" required @change="actualizarMaterias">
            <option value="">Selecciona...</option>
            <option v-for="s in 9" :key="s" :value="String(s)">{{ s }}°</option>
          </select>
        </div>
        <div class="col-md-5">
          <label class="form-label">Carrera</label>
          <select v-model="carrera" class="form-select" required>
            <option value="">Selecciona...</option>
            <option>Ing. en Sistemas Computacionales</option>
            <option>Ing. en Mecatrónica</option>
            <option>Ing. en Industrias Alimentarias</option>
            <option>Administración de Empresas</option>
            <option>Contador Público</option>
          </select>
        </div>
      </div>

      <div class="row mb-3">
        <div class="col-md-6">
          <label class="form-label">Email</label>
          <input v-model="email" type="email" class="form-control" placeholder="correo@ejemplo.com" />
        </div>
        <div class="col-md-6">
          <label class="form-label">Teléfono</label>
          <input v-model="telefono" type="tel" class="form-control" placeholder="492-000-0000" />
        </div>
      </div>

      <h5 class="mt-3">Materias del Semestre</h5>
      <hr>
      <div v-if="materiasActuales.length > 0" class="row mb-3">
        <div v-for="(materia, index) in materiasActuales" :key="index" class="col-md-4 form-check ms-3">
          <input class="form-check-input" type="checkbox" :value="materia" v-model="materiasSeleccionadas" />
          <label class="form-check-label">{{ materia }}</label>
        </div>
      </div>
      <p v-else class="text-muted">Selecciona un semestre para ver las materias.</p>

      <h5 class="mt-3">Materias de Especialidad</h5>
      <hr>
      <div class="row mb-3">
        <div v-for="(esp, index) in especialidades" :key="index" class="col-md-4 form-check ms-3">
          <input class="form-check-input" type="checkbox" :value="esp" v-model="especialidadSeleccionadas" />
          <label class="form-check-label">{{ esp }}</label>
        </div>
      </div>

      <h5 class="mt-3">Actividades Extraescolares</h5>
      <hr>
      <div class="row mb-3">
        <div v-for="(act, index) in actividades" :key="index" class="col-md-4 form-check ms-3">
          <input class="form-check-input" type="checkbox" :value="act" v-model="actividadesSeleccionadas" />
          <label class="form-check-label">{{ act }}</label>
        </div>
      </div>

      <div class="text-center mt-4">
        <button type="submit" class="btn btn-primary px-5">Inscribir Alumno</button>
      </div>

    </form>
  </div>
</template>

<style scoped>
</style>
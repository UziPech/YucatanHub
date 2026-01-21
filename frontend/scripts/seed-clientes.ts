/**
 * Script para poblar la tabla de clientes con datos de prueba
 */

import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Configurar dotenv para leer .env
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '../../.env') });

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('❌ Error: Faltan variables de entorno VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const CLIENTES_PRUEBA = [
    {
        nombre_completo: 'Juan Pérez García',
        email: 'juan.perez@email.com',
        telefono: '9991234567',
        ciudad: 'Mérida'
    },
    {
        nombre_completo: 'María Rodríguez López',
        email: 'maria.rodriguez@email.com',
        telefono: '9999876543',
        ciudad: 'Valladolid'
    },
    {
        nombre_completo: 'Carlos Sánchez Martínez',
        email: 'carlos.sanchez@email.com',
        telefono: '9991112233',
        ciudad: 'Progreso'
    },
    {
        nombre_completo: 'Ana Martínez Torres',
        email: 'ana.martinez@email.com',
        telefono: '9994445566',
        ciudad: 'Mérida'
    },
    {
        nombre_completo: 'Luis González Hernández',
        email: 'luis.gonzalez@email.com',
        telefono: '9997778899',
        ciudad: 'Izamal'
    },
    {
        nombre_completo: 'Sofía López Ramírez',
        email: 'sofia.lopez@email.com',
        telefono: '9992223344',
        ciudad: 'Mérida'
    },
    {
        nombre_completo: 'Jorge Ramírez Cruz',
        email: 'jorge.ramirez@email.com',
        telefono: '9995556677',
        ciudad: 'Tizimín'
    },
    {
        nombre_completo: 'Elena Cruz Flores',
        email: 'elena.cruz@email.com',
        telefono: '9998889900',
        ciudad: 'Mérida'
    },
    {
        nombre_completo: 'Miguel Flores Gómez',
        email: 'miguel.flores@email.com',
        telefono: '9993334455',
        ciudad: 'Motul'
    },
    {
        nombre_completo: 'Lucía Gómez Ruiz',
        email: 'lucia.gomez@email.com',
        telefono: '9996667788',
        ciudad: 'Mérida'
    }
];

async function seedClientes() {
    console.log('🌱 Iniciando seed de clientes...');

    try {
        // 1. Verificar si ya existen clientes
        const { count, error: countError } = await supabase
            .from('clientes')
            .select('*', { count: 'exact', head: true });

        if (countError) throw countError;

        if (count && count > 0) {
            console.log(`ℹ️ La tabla de clientes ya tiene ${count} registros. No se insertarán nuevos.`);
            return;
        }

        // 2. Insertar clientes de prueba
        const { data, error } = await supabase
            .from('clientes')
            .insert(CLIENTES_PRUEBA)
            .select();

        if (error) throw error;

        console.log(`✅ ${data.length} clientes insertados exitosamente.`);
    } catch (err) {
        console.error('❌ Error al insertar clientes:', err);
    }
}

seedClientes();

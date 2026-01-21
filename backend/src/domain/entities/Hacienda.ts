/**
 * Entidad de Dominio: Hacienda
 * Representa un recinto/venue de hacienda en Yucatán
 * Arquitectura: Onion - Capa de Dominio (sin dependencias externas)
 */

export class Hacienda {
  constructor(
    public readonly id: number,
    public readonly nombre: string,
    public readonly municipio: string,
    public readonly capacidadMax: number,
    public readonly precioRenta: number
  ) {
    this.validate();
  }

  private validate(): void {
    if (!this.nombre || this.nombre.trim().length === 0) {
      throw new Error('El nombre de la hacienda es requerido');
    }

    if (!this.municipio || this.municipio.trim().length === 0) {
      throw new Error('El municipio es requerido');
    }

    if (this.capacidadMax <= 0) {
      throw new Error('La capacidad máxima debe ser mayor a 0');
    }

    if (this.precioRenta < 0) {
      throw new Error('El precio de renta no puede ser negativo');
    }
  }

  /**
   * Calcula el costo total para un número de personas
   */
  calcularCostoTotal(numeroPersonas: number): number {
    if (numeroPersonas > this.capacidadMax) {
      throw new Error(`La hacienda solo tiene capacidad para ${this.capacidadMax} personas`);
    }
    return this.precioRenta;
  }

  /**
   * Verifica si la hacienda tiene capacidad para el evento
   */
  tieneCapacidad(numeroPersonas: number): boolean {
    return numeroPersonas <= this.capacidadMax;
  }
}

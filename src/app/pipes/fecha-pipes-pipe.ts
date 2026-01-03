import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'fechaPipes',
  standalone: true,
})
export class FechaPipesPipe implements PipeTransform {

  transform(fecha: string, minutos: number = Math.random()): string {
    if (fecha === null || minutos === null || isNaN(minutos) || fecha === undefined || minutos === undefined || minutos === 0) {
      return new Date().toString()
    }

    const fecha_final = new Date(fecha);
    fecha_final.setTime(fecha_final.getTime() + minutos * 60_000);
    return fecha_final.toString()
  }
}

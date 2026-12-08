package br.com.MyBar_API.MyBar_Project.dto;

import java.time.LocalDate;
import java.time.LocalTime;

public class MudancaModo {
	
	private LocalDate data;
	private LocalTime hora;
	
	public LocalDate getData() {
		return data;
	}
	public void setData(LocalDate data) {
		this.data = data;
	}
	public LocalTime getHora() {
		return hora;
	}
	public void setHora(LocalTime hora) {
		this.hora = hora;
	}
	
	

}

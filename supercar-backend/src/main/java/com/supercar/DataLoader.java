package com.supercar;

import com.supercar.model.Car;
import com.supercar.repository.CarRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    private final CarRepository carRepository;

    public DataLoader(CarRepository carRepository) {
        this.carRepository = carRepository;
    }

    @Override
    public void run(String... args) {
        if (carRepository.count() > 0) {
            return; // ne pas écraser les données existantes
        }

        createCar("Audi", "RS6", 2023, 130000, "Black", "/static/assets/audi.rs6.jpeg", "Sportback V8");
        createCar("BMW", "M4", 2023, 95000, "Blue", "/static/assets/bmw.m4.jpeg", "M Power coupe");
        createCar("Ferrari", "488 GTB", 2022, 280000, "Red", "/static/assets/ferrari.488.gtb.jpeg", "V8 turbo");
        createCar("Lamborghini", "Urus", 2024, 240000, "Yellow", "/static/assets/lamborghini.urus.jpeg", "Super SUV");
        createCar("Mercedes", "CLS", 2023, 110000, "White", "/static/assets/mercedes.cls.jpeg", "Luxury coupe");
        createCar("Mercedes", "G63 AMG", 2024, 210000, "Black", "/static/assets/mercedes.g63.amg.jpeg", "G Wagon AMG");
        createCar("Ford", "Mustang", 2023, 65000, "Orange", "/static/assets/mustang.jpeg", "American muscle");
        createCar("Porsche", "911 Carrera", 2024, 180000, "Silver", "/static/assets/porsche.911.carrera.jpeg", "Iconic 911");
        createCar("Range Rover", "Range Rover", 2024, 160000, "Grey", "/static/assets/range.rover.jpeg", "Luxury SUV");
        createCar("Rolls Royce", "Cullinan", 2024, 350000, "Black", "/static/assets/rollsroys.cullinan.jpeg", "Ultra luxury SUV");
    }

    private void createCar(String brand, String model, int year, double price, String color, String imageUrl, String desc) {
        Car c = new Car();
        c.setBrand(brand);
        c.setModel(model);
        c.setYear(year);
        c.setPrice(price);
        c.setColor(color);
        c.setImageUrl(imageUrl);
        c.setDescription(desc);
        carRepository.save(c);
    }
}
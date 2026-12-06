package com.supercar.controller;

import com.supercar.model.Car;
import com.supercar.repository.CarRepository;
import com.supercar.security.AdminAuth;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cars")
@CrossOrigin(origins = "*")
public class CarController {

    private final CarRepository carRepository;
    private final AdminAuth adminAuth;

    public CarController(CarRepository carRepository, AdminAuth adminAuth) {
        this.carRepository = carRepository;
        this.adminAuth = adminAuth;
    }

    @GetMapping
    public List<Car> getAllCars() {
        return carRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Car> getCarById(@PathVariable Long id) {
        return ResponseEntity.of(carRepository.findById(id));
    }

    @PostMapping
    public ResponseEntity<Car> createCar(@RequestHeader(value = "X-Admin-Token", required = false) String token,
                                         @RequestBody Car car) {
        if (!adminAuth.isValid(token)) return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        car.setId(null);
        return ResponseEntity.status(HttpStatus.CREATED).body(carRepository.save(car));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Car> updateCar(@RequestHeader(value = "X-Admin-Token", required = false) String token,
                                         @PathVariable Long id,
                                         @RequestBody Car carDetails) {
        if (!adminAuth.isValid(token)) return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        return carRepository.findById(id).map(car -> {
            car.setBrand(carDetails.getBrand());
            car.setModel(carDetails.getModel());
            car.setYear(carDetails.getYear());
            car.setPrice(carDetails.getPrice());
            car.setColor(carDetails.getColor());
            car.setImageUrl(carDetails.getImageUrl());
            car.setDescription(carDetails.getDescription());
            car.setAvailable(carDetails.isAvailable());
            return ResponseEntity.ok(carRepository.save(car));
        }).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCar(@RequestHeader(value = "X-Admin-Token", required = false) String token,
                                          @PathVariable Long id) {
        if (!adminAuth.isValid(token)) return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        if (!carRepository.existsById(id)) return ResponseEntity.notFound().build();
        carRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}

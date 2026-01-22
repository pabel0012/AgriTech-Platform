package com.example.assignment.model;

import jakarta.persistence.*;

@Entity
@Table(name = "success_stories")
public class SuccessStory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String farmer;

    @Column(nullable = false)
    private String location;

    @Column(nullable = false)
    private Integer age;

    @Column(nullable = false)
    private String farmSize;

    @Column(nullable = false)
    private String experience;

    @Column(nullable = false)
    private String beforeYield;

    @Column(nullable = false)
    private String afterYield;

    @Column(nullable = false)
    private String waterBefore;

    @Column(nullable = false)
    private String waterAfter;

    @Column(nullable = false)
    private String yieldIncrease;

    @Column(nullable = false)
    private String waterSaved;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String mainChallenges; // JSON array as string

    @Column(nullable = false, columnDefinition = "TEXT")
    private String solutions; // JSON array as string

    @Column(nullable = false, columnDefinition = "TEXT")
    private String results; // JSON array as string

    @Column(columnDefinition = "TEXT")
    private String testimonial;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String toolsUsed; // JSON array as string

    @Column(nullable = false)
    private String investment;

    @Column(nullable = false)
    private String roi;

    @Column(nullable = false)
    private String image;

    @Column(nullable = false)
    private String color;

    @Column(nullable = false)
    private String description;

    // Constructors
    public SuccessStory() {}

    public SuccessStory(String title, String farmer, String location, Integer age, String farmSize,
                       String experience, String beforeYield, String afterYield, String waterBefore,
                       String waterAfter, String yieldIncrease, String waterSaved, String mainChallenges,
                       String solutions, String results, String testimonial, String toolsUsed,
                       String investment, String roi, String image, String color, String description) {
        this.title = title;
        this.farmer = farmer;
        this.location = location;
        this.age = age;
        this.farmSize = farmSize;
        this.experience = experience;
        this.beforeYield = beforeYield;
        this.afterYield = afterYield;
        this.waterBefore = waterBefore;
        this.waterAfter = waterAfter;
        this.yieldIncrease = yieldIncrease;
        this.waterSaved = waterSaved;
        this.mainChallenges = mainChallenges;
        this.solutions = solutions;
        this.results = results;
        this.testimonial = testimonial;
        this.toolsUsed = toolsUsed;
        this.investment = investment;
        this.roi = roi;
        this.image = image;
        this.color = color;
        this.description = description;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getFarmer() { return farmer; }
    public void setFarmer(String farmer) { this.farmer = farmer; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public Integer getAge() { return age; }
    public void setAge(Integer age) { this.age = age; }

    public String getFarmSize() { return farmSize; }
    public void setFarmSize(String farmSize) { this.farmSize = farmSize; }

    public String getExperience() { return experience; }
    public void setExperience(String experience) { this.experience = experience; }

    public String getBeforeYield() { return beforeYield; }
    public void setBeforeYield(String beforeYield) { this.beforeYield = beforeYield; }

    public String getAfterYield() { return afterYield; }
    public void setAfterYield(String afterYield) { this.afterYield = afterYield; }

    public String getWaterBefore() { return waterBefore; }
    public void setWaterBefore(String waterBefore) { this.waterBefore = waterBefore; }

    public String getWaterAfter() { return waterAfter; }
    public void setWaterAfter(String waterAfter) { this.waterAfter = waterAfter; }

    public String getYieldIncrease() { return yieldIncrease; }
    public void setYieldIncrease(String yieldIncrease) { this.yieldIncrease = yieldIncrease; }

    public String getWaterSaved() { return waterSaved; }
    public void setWaterSaved(String waterSaved) { this.waterSaved = waterSaved; }

    public String getMainChallenges() { return mainChallenges; }
    public void setMainChallenges(String mainChallenges) { this.mainChallenges = mainChallenges; }

    public String getSolutions() { return solutions; }
    public void setSolutions(String solutions) { this.solutions = solutions; }

    public String getResults() { return results; }
    public void setResults(String results) { this.results = results; }

    public String getTestimonial() { return testimonial; }
    public void setTestimonial(String testimonial) { this.testimonial = testimonial; }

    public String getToolsUsed() { return toolsUsed; }
    public void setToolsUsed(String toolsUsed) { this.toolsUsed = toolsUsed; }

    public String getInvestment() { return investment; }
    public void setInvestment(String investment) { this.investment = investment; }

    public String getRoi() { return roi; }
    public void setRoi(String roi) { this.roi = roi; }

    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }

    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}

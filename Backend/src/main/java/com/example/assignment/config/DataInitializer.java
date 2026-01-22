package com.example.assignment.config;

import com.example.assignment.model.Product;
import com.example.assignment.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Autowired
    private ProductRepository productRepository;

    @Bean
    CommandLineRunner initDatabase() {
        return args -> {
            // Check if products already exist
            if (productRepository.count() == 0) {
                System.out.println("🌱 Initializing products database with comprehensive agricultural products...");

                // FERTILIZERS & NUTRIENTS (15 items)
                productRepository.save(new Product(null, "NPK Fertilizer 20-20-20", "Fertilizers", 550.0, 200, 0, "🌱", "Balanced NPK fertilizer for all-purpose crop nutrition"));
                productRepository.save(new Product(null, "Urea Fertilizer 46-0-0", "Fertilizers", 420.0, 300, 0, "💚", "High nitrogen content for vegetative growth"));
                productRepository.save(new Product(null, "DAP Fertilizer 18-46-0", "Fertilizers", 680.0, 250, 0, "🌾", "Di-ammonium phosphate for root development"));
                productRepository.save(new Product(null, "Potash Fertilizer MOP", "Fertilizers", 490.0, 180, 0, "🍃", "Muriate of Potash for fruit quality and disease resistance"));
                productRepository.save(new Product(null, "Organic Compost 10kg", "Fertilizers", 350.0, 150, 0, "♻️", "Premium organic compost enriched with microorganisms"));
                productRepository.save(new Product(null, "Vermicompost Premium", "Fertilizers", 280.0, 200, 0, "🪱", "Earthworm-processed organic fertilizer"));
                productRepository.save(new Product(null, "Bio NPK Liquid", "Fertilizers", 580.0, 120, 0, "💧", "Liquid biofertilizer with nitrogen-fixing bacteria"));
                productRepository.save(new Product(null, "Micronutrient Mix", "Fertilizers", 450.0, 100, 0, "🔬", "Complete micronutrient blend - Zinc, Boron, Iron"));
                productRepository.save(new Product(null, "Calcium Nitrate", "Fertilizers", 520.0, 140, 0, "🧪", "Water-soluble calcium and nitrogen source"));
                productRepository.save(new Product(null, "Humic Acid Granules", "Fertilizers", 720.0, 90, 0, "🌿", "Improves soil structure and nutrient absorption"));
                productRepository.save(new Product(null, "Seaweed Extract", "Fertilizers", 890.0, 80, 0, "🌊", "Natural plant growth stimulant from marine algae"));
                productRepository.save(new Product(null, "Bone Meal Fertilizer", "Fertilizers", 380.0, 110, 0, "🦴", "Slow-release phosphorus for flowering plants"));
                productRepository.save(new Product(null, "Neem Cake Powder", "Fertilizers", 320.0, 160, 0, "🌳", "Organic fertilizer with pest control properties"));
                productRepository.save(new Product(null, "Sulphur 90% WDG", "Fertilizers", 410.0, 130, 0, "⚗️", "Soil acidifier and fungicide"));
                productRepository.save(new Product(null, "Magnesium Sulphate", "Fertilizers", 290.0, 170, 0, "💎", "Epsom salt for magnesium deficiency"));

                // SEEDS (20 items)
                productRepository.save(new Product(null, "Hybrid Rice Seeds BR28", "Seeds", 850.0, 500, 0, "🌾", "High-yielding BRRI Dhan 28 variety"));
                productRepository.save(new Product(null, "Hybrid Rice BRRI Dhan 29", "Seeds", 920.0, 450, 0, "🌾", "Boro season high-yield paddy seeds"));
                productRepository.save(new Product(null, "Wheat Seeds (Shatabdi)", "Seeds", 450.0, 300, 0, "🌾", "High protein wheat variety for Bangladesh"));
                productRepository.save(new Product(null, "Maize Hybrid Seeds", "Seeds", 680.0, 350, 0, "🌽", "NK-40 hybrid maize for fodder and grain"));
                productRepository.save(new Product(null, "Potato Seeds (Cardinal)", "Seeds", 1200.0, 200, 0, "🥔", "Disease-resistant potato variety"));
                productRepository.save(new Product(null, "Tomato Seeds (BARI-2)", "Seeds", 180.0, 400, 0, "🍅", "Heat-tolerant tomato variety"));
                productRepository.save(new Product(null, "Cucumber Seeds (Hybrid)", "Seeds", 220.0, 350, 0, "🥒", "High-yielding cucumber for summer"));
                productRepository.save(new Product(null, "Brinjal Seeds (BARI-8)", "Seeds", 150.0, 300, 0, "🍆", "Round purple brinjal variety"));
                productRepository.save(new Product(null, "Chilli Seeds (BARI-1)", "Seeds", 280.0, 250, 0, "🌶️", "Hot chilli variety for local market"));
                productRepository.save(new Product(null, "Cabbage Seeds", "Seeds", 190.0, 280, 0, "🥬", "Green ball cabbage hybrid"));
                productRepository.save(new Product(null, "Cauliflower Seeds", "Seeds", 210.0, 260, 0, "🥦", "White snowball cauliflower"));
                productRepository.save(new Product(null, "Carrot Seeds (New Kuroda)", "Seeds", 160.0, 320, 0, "🥕", "Orange carrot for fresh market"));
                productRepository.save(new Product(null, "Radish Seeds (White)", "Seeds", 120.0, 400, 0, "🥕", "Long white radish variety"));
                productRepository.save(new Product(null, "Spinach Seeds (Palak)", "Seeds", 90.0, 500, 0, "🥬", "Green leafy spinach for all seasons"));
                productRepository.save(new Product(null, "Coriander Seeds", "Seeds", 80.0, 450, 0, "🌿", "Aromatic coriander for cooking"));
                productRepository.save(new Product(null, "Okra Seeds (BARI Dherosh)", "Seeds", 140.0, 380, 0, "🫘", "Green okra ladyfinger variety"));
                productRepository.save(new Product(null, "Pumpkin Seeds", "Seeds", 170.0, 200, 0, "🎃", "Large orange pumpkin variety"));
                productRepository.save(new Product(null, "Bitter Gourd Seeds", "Seeds", 200.0, 220, 0, "🥒", "Green bitter gourd medicinal variety"));
                productRepository.save(new Product(null, "Bottle Gourd Seeds", "Seeds", 130.0, 300, 0, "🍈", "Long green bottle gourd"));
                productRepository.save(new Product(null, "Bean Seeds (Bush Type)", "Seeds", 110.0, 350, 0, "🫘", "Green bean for fresh consumption"));

                // TOOLS (25 items)
                productRepository.save(new Product(null, "Spade (Kodal) Steel", "Tools", 380.0, 150, 0, "⛏️", "Heavy-duty steel spade for digging"));
                productRepository.save(new Product(null, "Hand Hoe (Nirani)", "Tools", 320.0, 200, 0, "🔨", "Traditional hand hoe for weeding"));
                productRepository.save(new Product(null, "Sickle (Kachi) Stainless", "Tools", 250.0, 250, 0, "🪝", "Sharp stainless steel sickle for harvesting"));
                productRepository.save(new Product(null, "Garden Fork 4-Prong", "Tools", 420.0, 120, 0, "🍴", "4-prong garden fork for soil aeration"));
                productRepository.save(new Product(null, "Rake (Bamboo Handle)", "Tools", 290.0, 180, 0, "🧹", "Metal rake for leveling soil"));
                productRepository.save(new Product(null, "Pruning Shears Premium", "Tools", 680.0, 100, 0, "✂️", "Professional bypass pruning shears"));
                productRepository.save(new Product(null, "Hedge Shears", "Tools", 890.0, 80, 0, "✂️", "Long-blade shears for trimming hedges"));
                productRepository.save(new Product(null, "Garden Trowel Set", "Tools", 220.0, 200, 0, "🔧", "3-piece trowel set for transplanting"));
                productRepository.save(new Product(null, "Watering Can 10L", "Tools", 350.0, 150, 0, "💧", "Plastic watering can with sprinkler head"));
                productRepository.save(new Product(null, "Hand Sprayer 2L", "Tools", 480.0, 180, 0, "💦", "Pressure hand sprayer for pesticides"));
                productRepository.save(new Product(null, "Knapsack Sprayer 16L", "Tools", 2500.0, 60, 0, "🎒", "Manual knapsack sprayer for large areas"));
                productRepository.save(new Product(null, "Garden Hose 20m", "Tools", 890.0, 100, 0, "🚿", "Flexible PVC garden hose with nozzle"));
                productRepository.save(new Product(null, "Wheelbarrow Steel", "Tools", 3500.0, 40, 0, "🛒", "Heavy-duty steel wheelbarrow 100kg capacity"));
                productRepository.save(new Product(null, "Garden Gloves Pair", "Tools", 120.0, 300, 0, "🧤", "Protective gardening gloves cotton blend"));
                productRepository.save(new Product(null, "Seed Dibber", "Tools", 180.0, 150, 0, "📍", "Wooden seed dibber for planting"));
                productRepository.save(new Product(null, "Soil pH Meter", "Tools", 680.0, 90, 0, "📊", "Digital soil pH and moisture meter"));
                productRepository.save(new Product(null, "Garden Knife", "Tools", 280.0, 160, 0, "🔪", "Multi-purpose garden harvesting knife"));
                productRepository.save(new Product(null, "Plant Support Stakes 50pc", "Tools", 320.0, 120, 0, "🎋", "Bamboo stakes for plant support"));
                productRepository.save(new Product(null, "Garden Twine 100m", "Tools", 150.0, 200, 0, "🧵", "Jute twine for tying plants"));
                productRepository.save(new Product(null, "Compost Bin 100L", "Tools", 2200.0, 50, 0, "♻️", "Large compost bin with ventilation"));
                productRepository.save(new Product(null, "Seed Tray 98 Cells", "Tools", 180.0, 150, 0, "📦", "Plastic seedling tray for germination"));
                productRepository.save(new Product(null, "Garden Secateurs", "Tools", 420.0, 140, 0, "✂️", "Heavy-duty secateurs for thick branches"));
                productRepository.save(new Product(null, "Weeder Tool V-Shape", "Tools", 190.0, 170, 0, "🔱", "V-shaped weeder for removing weeds"));
                productRepository.save(new Product(null, "Grafting Knife", "Tools", 580.0, 80, 0, "🔪", "Professional grafting and budding knife"));
                productRepository.save(new Product(null, "Garden Apron with Pockets", "Tools", 290.0, 110, 0, "👕", "Canvas garden apron with tool pockets"));

                // EQUIPMENT & TECHNOLOGY (25 items)
                productRepository.save(new Product(null, "Drip Irrigation Kit 1 Acre", "Equipment", 12000.0, 30, 0, "💦", "Complete drip system with filters and pipes"));
                productRepository.save(new Product(null, "Sprinkler System Set", "Equipment", 8500.0, 40, 0, "🚿", "Rotating sprinkler irrigation system"));
                productRepository.save(new Product(null, "Solar Water Pump 1HP", "Equipment", 25000.0, 15, 0, "☀️", "Solar-powered water pump for irrigation"));
                productRepository.save(new Product(null, "Submersible Pump 2HP", "Equipment", 18000.0, 25, 0, "⚡", "Electric submersible water pump"));
                productRepository.save(new Product(null, "Power Weeder Machine", "Equipment", 22000.0, 20, 0, "⚙️", "Petrol-powered weeder for large farms"));
                productRepository.save(new Product(null, "Brush Cutter 2-Stroke", "Equipment", 15000.0, 35, 0, "🔧", "Portable brush cutter for grass cutting"));
                productRepository.save(new Product(null, "Mini Tiller Cultivator", "Equipment", 28000.0, 12, 0, "🚜", "7HP mini power tiller for small farms"));
                productRepository.save(new Product(null, "Seed Drill Machine", "Equipment", 35000.0, 10, 0, "🌾", "Manual seed drill for row planting"));
                productRepository.save(new Product(null, "Fertilizer Spreader", "Equipment", 4500.0, 30, 0, "🌱", "Hand-push fertilizer spreader"));
                productRepository.save(new Product(null, "Chaff Cutter Machine", "Equipment", 18000.0, 18, 0, "✂️", "Electric chaff cutter for animal feed"));
                productRepository.save(new Product(null, "Grain Thresher Machine", "Equipment", 45000.0, 8, 0, "🌾", "Pedal-operated grain thresher"));
                productRepository.save(new Product(null, "Paddy Separator", "Equipment", 8500.0, 15, 0, "🌾", "Manual paddy separator for cleaning"));
                productRepository.save(new Product(null, "Greenhouse Poly Sheet 200 micron", "Equipment", 3500.0, 50, 0, "🏠", "UV-stabilized greenhouse covering"));
                productRepository.save(new Product(null, "Shade Net 50% Green", "Equipment", 1200.0, 80, 0, "🕸️", "Agricultural shade net 50% density"));
                productRepository.save(new Product(null, "Mulch Film Black 25 micron", "Equipment", 1800.0, 70, 0, "⬛", "Black plastic mulch film roll"));
                productRepository.save(new Product(null, "Anti-Bird Net", "Equipment", 2200.0, 60, 0, "🕸️", "Nylon anti-bird protection net"));
                productRepository.save(new Product(null, "LED Grow Light 100W", "Equipment", 3500.0, 40, 0, "💡", "Full spectrum LED for indoor farming"));
                productRepository.save(new Product(null, "Soil Moisture Sensor", "Equipment", 1200.0, 50, 0, "📊", "Automatic soil moisture detection sensor"));
                productRepository.save(new Product(null, "Weather Station Digital", "Equipment", 8500.0, 20, 0, "🌡️", "Digital weather station with temperature, humidity"));
                productRepository.save(new Product(null, "Automatic Timer Controller", "Equipment", 2500.0, 45, 0, "⏰", "Programmable irrigation timer"));
                productRepository.save(new Product(null, "Fogger System 10 Nozzle", "Equipment", 6500.0, 25, 0, "💨", "High-pressure misting system"));
                productRepository.save(new Product(null, "Grain Storage Bin 500kg", "Equipment", 4200.0, 35, 0, "🗄️", "Metal grain storage container"));
                productRepository.save(new Product(null, "Vermicompost Bed Kit", "Equipment", 3800.0, 30, 0, "🪱", "Complete vermicomposting setup"));
                productRepository.save(new Product(null, "Poly House Frame Kit", "Equipment", 55000.0, 5, 0, "🏗️", "Galvanized steel polyhouse frame"));
                productRepository.save(new Product(null, "Portable Generator 2KVA", "Equipment", 32000.0, 10, 0, "⚡", "Petrol generator for farm equipment"));

                System.out.println("✅ Products database initialized with 85 comprehensive agricultural items");
            } else {
                System.out.println("ℹ️ Products already exist in database. Current count: " + productRepository.count());
            }
        };
    }
}

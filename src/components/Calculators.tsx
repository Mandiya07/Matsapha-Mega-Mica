import React, { useState } from "react";
import { 
  Calculator, Paintbrush, Building, Layers, Droplet, Hammer, ArrowRight,
  Sun, Zap, Leaf, Box, Droplets, Map, Fence, Wrench, Home
} from "lucide-react";
import { Product } from "../types";

interface CalculatorsProps {
  onAddSpecialItems: (name: string, quantity: number, price: number, brand: string) => void;
  availableProducts: Product[];
}

type CalcType = 
  | "concrete" | "paint" | "tile" | "brick" | "roofing" | "flooring" 
  | "wallpaper" | "fence" | "watertank" | "electricalload" | "lighting" 
  | "pipe" | "gardensoil" | "decking";

export default function Calculators({ onAddSpecialItems, availableProducts }: CalculatorsProps) {
  const [activeCalc, setActiveCalc] = useState<CalcType>("concrete");
  const [addedItemName, setAddedItemName] = useState<string | null>(null);

  // States
  const [length, setLength] = useState<number>(5);
  const [width, setWidth] = useState<number>(4);
  const [height, setHeight] = useState<number>(2.4);
  const [depth, setDepth] = useState<number>(0.1); 
  const [layers, setLayers] = useState<number>(2);
  const [buffer, setBuffer] = useState<number>(10);
  const [typeSelect, setTypeSelect] = useState<string>("standard");
  const [usageSelect, setUsageSelect] = useState<number>(3); // e.g. people

  // Helpers
  const area = Number((length * width).toFixed(2));
  const wallArea = Number((length * height).toFixed(2));
  const areaWithWastage = area * (1 + buffer / 100);
  const volume = Number((length * width * depth).toFixed(2));
  const showAdded = (msg: string) => {
    setAddedItemName(msg);
    setTimeout(() => setAddedItemName(null), 3500);
  };

  // 1. Concrete Layout & Logic
  const cementBagsNeeded = Math.ceil(volume * 7);
  const riverSandNeeded = (volume * 0.65).toFixed(2);
  const aggregateStoneNeeded = (volume * 0.75).toFixed(2);
  const handleAddConcrete = () => {
    onAddSpecialItems("Afrisam SupaSet Cement (50kg)", cementBagsNeeded, 115, "Afrisam");
    showAdded(`Afrisam SupaSet Cement x${cementBagsNeeded}`);
  };

  // 2. Paint
  const paintVolumeNeeded = Math.ceil((wallArea * layers) / 5); // 5sqm per L
  const paint20LCansNeeded = Math.ceil(paintVolumeNeeded / 20);
  const handleAddPaint = () => {
    onAddSpecialItems("Plascon White Paint (20L)", paint20LCansNeeded, 1650, "Plascon");
    showAdded(`Plascon Paint 20L x${paint20LCansNeeded}`);
  };

  // 3. Tile
  let tileSizeInSqMeter = 0.25; // default 500x500
  if (typeSelect === "600x600") tileSizeInSqMeter = 0.36;
  if (typeSelect === "300x300") tileSizeInSqMeter = 0.09;
  const totalTilesNeeded = Math.ceil(areaWithWastage / tileSizeInSqMeter);
  const boxesNeeded = Math.ceil(totalTilesNeeded / 8); 
  const handleAddTiles = () => {
    onAddSpecialItems(`Ceramic Floor Tiles (Box of 8)`, boxesNeeded, 220, "Mega");
    showAdded(`Tiles Box x${boxesNeeded}`);
  };

  // 4. Brick
  const bricksCountPerSqMeter = typeSelect === "double" ? 110 : 55;
  const bricksNeeded = Math.ceil(wallArea * bricksCountPerSqMeter * 1.05); // 5% waste
  const brickCementBags = Math.ceil((bricksNeeded / 1000) * 3);
  const handleAddBricks = () => {
    onAddSpecialItems("Solid Clay Bricks Premium", bricksNeeded, 3.50, "Local");
    onAddSpecialItems("Brick Cement (50kg)", brickCementBags, 105, "Afrisam");
    showAdded(`Bricks x${bricksNeeded} & Cement x${brickCementBags}`);
  };

  // 5. Roofing
  const pitchFactor = 1.15; // standard pitch
  const roofArea = area * pitchFactor;
  const sheetCoverage = 3 * 0.8; // 3m length x 0.8m width
  const sheetsNeeded = Math.ceil((roofArea / sheetCoverage) * 1.1);
  const handleAddRoofing = () => {
    onAddSpecialItems("Corrugated Iron Sheet 3m", sheetsNeeded, 210, "Sisal");
    showAdded(`Roof Sheets x${sheetsNeeded}`);
  };

  // 6. Flooring (Laminate)
  const laminateBoxCoverage = 2.4;
  const laminateBoxes = Math.ceil(areaWithWastage / laminateBoxCoverage);
  const handleAddFlooring = () => {
    onAddSpecialItems("Laminate Flooring Box", laminateBoxes, 450, "Krono");
    showAdded(`Laminate Boxes x${laminateBoxes}`);
  };

  // 7. Wallpaper
  const wallpaperRollCoverage = 5.3; // standard roll
  const rollsNeeded = Math.ceil((wallArea * 1.1) / wallpaperRollCoverage);
  const handleAddWallpaper = () => {
    onAddSpecialItems("Wallpaper Roll Standard", rollsNeeded, 300, "Decor");
    showAdded(`Wallpaper Rolls x${rollsNeeded}`);
  };

  // 8. Fence
  const postsNeeded = Math.ceil(length / 3) + 1; // 3m spacing
  const meshRollsNeeded = Math.ceil(length / 30); // 30m rolls
  const handleAddFence = () => {
    onAddSpecialItems("Fence Post 2.4m", postsNeeded, 180, "Timber");
    onAddSpecialItems("Wire Mesh Roll 30m", meshRollsNeeded, 1200, "Wire");
    showAdded(`Fence Posts x${postsNeeded} & Mesh x${meshRollsNeeded}`);
  };

  // 9. Water Tank
  const litersPerPerson = 150; // daily usage
  const recommendedTankSize = usageSelect * litersPerPerson * 7; // 1 week reserve
  let actualTankSize = 1000;
  if(recommendedTankSize > 1000) actualTankSize = 2500;
  if(recommendedTankSize > 2500) actualTankSize = 5000;
  if(recommendedTankSize > 5000) actualTankSize = 10000;
  const handleAddTank = () => {
    onAddSpecialItems(`EcoTank ${actualTankSize}L`, 1, actualTankSize * 1.5, "EcoTank");
    showAdded(`Water Tank ${actualTankSize}L x1`);
  };

  // 10. Electrical Load
  const lightsQty = length; 
  const plugsQty = width;
  const estKW = (lightsQty * 0.05) + (plugsQty * 0.5) + (usageSelect * 2); // heavy appliances
  const handleAddElec = () => {
    onAddSpecialItems(`Distribution Board ${estKW > 10 ? 'Large' : 'Standard'}`, 1, 1500, "CBI");
    showAdded(`DB Board x1`);
  };

  // 11. Lighting
  const lumensRequired = area * 300; // 300 lx for general
  const downlightsNeeded = Math.ceil(lumensRequired / 800); // 800 per light
  const handleAddLight = () => {
    onAddSpecialItems("LED Downlight 9W", downlightsNeeded, 120, "Philips");
    showAdded(`LED Downlights x${downlightsNeeded}`);
  };

  // 12. Pipe
  const pipeLengths = Math.ceil((length * 1.1) / 6); // 6m lengths
  const handleAddPipe = () => {
    onAddSpecialItems("PVC Pipe 110mm 6m", pipeLengths, 220, "Pipeco");
    showAdded(`PVC Pipes x${pipeLengths}`);
  };

  // 13. Garden Soil
  const soilBags = Math.ceil(volume / 0.03); // 30dm (0.03 m3) bags
  const handleAddSoil = () => {
    onAddSpecialItems("Organic Compost Bag 30dm", soilBags, 65, "Green");
    showAdded(`Soil Bags x${soilBags}`);
  };

  // 14. Decking
  const deckingBoards = Math.ceil(areaWithWastage / (0.1 * 3)); // 100mm wide, 3m length
  const deckScrews = Math.ceil(deckingBoards * 10);
  const handleAddDecking = () => {
    onAddSpecialItems("Treated Decking Timber 3m", deckingBoards, 140, "Timber");
    onAddSpecialItems("Decking Screws Pack", Math.ceil(deckScrews / 100), 85, "Fixings");
    showAdded(`Decking Boards x${deckingBoards}`);
  };

  const calculatorsList = [
    { id: "concrete", label: "Concrete Slab", icon: Hammer },
    { id: "paint", label: "Paint Shield", icon: Paintbrush },
    { id: "tile", label: "Ceramic Tiles", icon: Layers },
    { id: "brick", label: "Brick Walls", icon: Building },
    { id: "roofing", label: "Roofing Sheets", icon: Home },
    { id: "flooring", label: "Laminate Floors", icon: Layers },
    { id: "wallpaper", label: "Wallpaper", icon: Map },
    { id: "fence", label: "Fencing / Gates", icon: Fence },
    { id: "watertank", label: "Water Tanks", icon: Droplets },
    { id: "electricalload", label: "Electrical Load", icon: Zap },
    { id: "lighting", label: "Room Lighting", icon: Sun },
    { id: "pipe", label: "Plumbing Pipe", icon: Wrench },
    { id: "gardensoil", label: "Garden Soil", icon: Leaf },
    { id: "decking", label: "Timber Decking", icon: Box },
  ];

  return (
    <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm transition-all" id="calc-workspace">
      <div className="border-b border-gray-50 pb-5 mb-6">
        <div className="flex items-center gap-2 text-[#004C97] font-bold text-xs uppercase tracking-wider">
          <Calculator className="w-4 h-4 text-[#F7941D]" />
          SADC Building Estimators
        </div>
        <h2 className="text-xl font-bold text-gray-900 mt-1">Matsapha Concrete & Material Calculators</h2>
        <p className="text-xs text-gray-500 mt-0.5">Comprehensive estimating tools for every dimension of your build.</p>
        
        {/* Chips */}
        <div className="flex flex-wrap gap-2 mt-4 max-h-48 overflow-y-auto bg-gray-50 p-2 rounded-xl border border-gray-100">
          {calculatorsList.map((calc) => {
            const Icon = calc.icon;
            return (
              <button
                key={calc.id}
                onClick={() => {
                  setActiveCalc(calc.id as CalcType);
                  setAddedItemName(null);
                  setLength(5);
                  setWidth(4);
                  setHeight(2.4);
                  setDepth(0.1);
                }}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors border ${
                  activeCalc === calc.id 
                    ? "bg-[#004C97] text-white border-[#004C97] shadow" 
                    : "bg-white text-gray-600 border-gray-200 hover:text-[#004C97] hover:border-[#004C97]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{calc.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: PARAMETERS CONTROL PANEL */}
        <div className="lg:col-span-6 space-y-5 bg-gray-50/55 p-5 rounded-xl border border-gray-100">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
            <span>⚙️ Configure Metrics</span>
          </h3>

          {/* SHARED DIMENSION CONTROLS */}
          {(activeCalc === "concrete" || activeCalc === "roofing" || activeCalc === "flooring" || activeCalc === "tile" || activeCalc === "gardensoil" || activeCalc === "decking" || activeCalc === "lighting") && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Length (m):</label>
                <input type="number" min="0" step="0.5" className="w-full p-2 bg-white border border-gray-200 text-xs rounded-lg" value={length} onChange={(e) => setLength(Number(e.target.value))} />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Width (m):</label>
                <input type="number" min="0" step="0.5" className="w-full p-2 bg-white border border-gray-200 text-xs rounded-lg" value={width} onChange={(e) => setWidth(Number(e.target.value))} />
              </div>
            </div>
          )}

          {(activeCalc === "paint" || activeCalc === "brick" || activeCalc === "wallpaper") && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Wall Length (m):</label>
                <input type="number" min="0" step="0.5" className="w-full p-2 bg-white border border-gray-200 text-xs rounded-lg" value={length} onChange={(e) => setLength(Number(e.target.value))} />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Height (m):</label>
                <input type="number" min="0" step="0.1" className="w-full p-2 bg-white border border-gray-200 text-xs rounded-lg" value={height} onChange={(e) => setHeight(Number(e.target.value))} />
              </div>
            </div>
          )}

          {(activeCalc === "fence" || activeCalc === "pipe") && (
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Total Linear Run Length (m):</label>
              <input type="number" min="0" step="1" className="w-full p-2 bg-white border border-gray-200 text-xs rounded-lg" value={length} onChange={(e) => setLength(Number(e.target.value))} />
            </div>
          )}

          {/* SPECIFIC CONTROLS */}
          {activeCalc === "watertank" && (
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Number of People in Household:</label>
              <input type="number" min="1" step="1" className="w-full p-2 bg-white border border-gray-200 text-xs rounded-lg" value={usageSelect} onChange={(e) => setUsageSelect(Number(e.target.value))} />
            </div>
          )}

          {activeCalc === "electricalload" && (
            <div className="space-y-4">
              <div><label className="block text-xs font-bold text-gray-700 mb-1">Number of Lights:</label><input type="number" className="w-full p-2 border border-gray-200 text-xs rounded-lg" value={length} onChange={(e) => setLength(Number(e.target.value))} /></div>
              <div><label className="block text-xs font-bold text-gray-700 mb-1">Number of Plugs (Sockets):</label><input type="number" className="w-full p-2 border border-gray-200 text-xs rounded-lg" value={width} onChange={(e) => setWidth(Number(e.target.value))} /></div>
              <div><label className="block text-xs font-bold text-gray-700 mb-1">Heavy Appliances (Geysers, Stoves):</label><input type="number" className="w-full p-2 border border-gray-200 text-xs rounded-lg" value={usageSelect} onChange={(e) => setUsageSelect(Number(e.target.value))} /></div>
            </div>
          )}

          {(activeCalc === "concrete" || activeCalc === "gardensoil") && (
             <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Depth / Thickness (m):</label>
              <input type="number" min="0" step="0.05" className="w-full p-2 bg-white border border-gray-200 text-xs rounded-lg" value={depth} onChange={(e) => setDepth(Number(e.target.value))} />
            </div>
          )}

          {activeCalc === "paint" && (
            <div><label className="block text-xs font-bold text-gray-700 mb-1">Coats/Layers (1-3):</label><input type="number" min="1" max="3" className="w-full p-2 border border-gray-200 text-xs rounded-lg" value={layers} onChange={(e) => setLayers(Number(e.target.value))} /></div>
          )}

          {activeCalc === "tile" && (
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Tile Dimensions:</label>
              <select value={typeSelect} onChange={(e) => setTypeSelect(e.target.value)} className="w-full border border-gray-200 p-2 text-xs rounded-lg">
                <option value="300x300">300x300mm</option>
                <option value="500x500">500x500mm</option>
                <option value="600x600">600x600mm</option>
              </select>
            </div>
          )}

          {activeCalc === "brick" && (
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Wall Type:</label>
              <select value={typeSelect} onChange={(e) => setTypeSelect(e.target.value)} className="w-full border border-gray-200 p-2 text-xs rounded-lg">
                <option value="single">Single Skin (110mm)</option>
                <option value="double">Double Skin (220mm)</option>
              </select>
            </div>
          )}

          {(activeCalc === "tile" || activeCalc === "flooring" || activeCalc === "wallpaper" || activeCalc === "decking") && (
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Wastage Buffer (%):</label>
              <input type="range" min="5" max="25" step="5" className="w-full accent-[#004C97]" value={buffer} onChange={(e) => setBuffer(Number(e.target.value))} />
              <div className="text-[10px] text-gray-400 text-right mt-1">{buffer}%</div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: DETAILED COMPUTATION OUTPUT */}
        <div className="lg:col-span-6 space-y-6">
          <div className="p-6 rounded-xl bg-gray-900 text-white shadow-md relative overflow-hidden">
             <div className="absolute right-0 top-0 bg-[#F7941D] text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-bl-lg">
              Est. Results
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-gray-400 text-[10px] uppercase tracking-wider font-mono">Matsapha Depot Computation</span>
                <h4 className="text-lg font-bold mt-1 text-white">Estimated Material Breakdown</h4>
              </div>

              {/* Dynamic Output Sections */}
              <div className="space-y-4 text-xs font-normal border-b border-gray-800 pb-4">
                
                {activeCalc === "concrete" && (
                  <>
                    <p className="text-gray-400">Total Slab Volume: <span className="font-mono text-[#F7941D] font-bold text-base">{volume} m³</span></p>
                    <p className="text-gray-400">Afrisam SupaSet (50kg): <span className="font-mono text-white font-bold text-base">{cementBagsNeeded} Bags</span></p>
                    <p className="text-gray-400 mt-2">River Sand: <span className="font-mono text-white font-bold">{riverSandNeeded} m³</span> | Stone: <span className="font-mono text-white font-bold">{aggregateStoneNeeded} m³</span></p>
                  </>
                )}

                {activeCalc === "paint" && (
                  <>
                    <p className="text-gray-400">Wall Area: <span className="font-mono text-[#F7941D] font-bold text-base">{wallArea} m²</span></p>
                    <p className="text-gray-400">Paint Needed: <span className="font-mono text-white font-bold text-base">{paintVolumeNeeded} Litres</span></p>
                    <p className="text-gray-300 mt-2">{paint20LCansNeeded} x 20-Litre Cans</p>
                  </>
                )}

                {activeCalc === "tile" && (
                  <>
                    <p className="text-gray-400">Floor Area (incl Waste): <span className="font-mono text-[#F7941D] font-bold text-base">{areaWithWastage.toFixed(2)} m²</span></p>
                    <p className="text-gray-400">Est. Total Tiles: <span className="font-mono text-white font-bold text-base">{totalTilesNeeded} Tiles</span></p>
                    <p className="text-[#F7941D] mt-2 font-bold">{boxesNeeded} Boxes Recommended</p>
                  </>
                )}

                {activeCalc === "brick" && (
                  <>
                     <p className="text-gray-400">Wall Area: <span className="font-mono text-[#F7941D] font-bold text-base">{wallArea} m²</span></p>
                     <p className="text-gray-400">Solid Bricks Required: <span className="font-mono text-white font-bold text-base">{bricksNeeded} Bricks</span></p>
                     <p className="text-gray-300 mt-2">Joint Mortar Cement: {brickCementBags} Bags (50kg)</p>
                  </>
                )}

                {activeCalc === "roofing" && (
                  <>
                     <p className="text-gray-400">Plan Area (incl pitch): <span className="font-mono text-[#F7941D] font-bold text-base">{roofArea.toFixed(2)} m²</span></p>
                     <p className="text-gray-400">3m Iron Sheets: <span className="font-mono text-white font-bold text-base">{sheetsNeeded} Sheets</span></p>
                  </>
                )}

                {activeCalc === "flooring" && (
                  <>
                     <p className="text-gray-400">Room Area: <span className="font-mono text-[#F7941D] font-bold text-base">{area} m²</span></p>
                     <p className="text-gray-400">Laminate Boxes Required: <span className="font-mono text-white font-bold text-base">{laminateBoxes} Boxes</span></p>
                  </>
                )}

                {activeCalc === "wallpaper" && (
                  <>
                     <p className="text-gray-400">Wall Area: <span className="font-mono text-[#F7941D] font-bold text-base">{wallArea} m²</span></p>
                     <p className="text-gray-400">Wallpaper Rolls Required: <span className="font-mono text-white font-bold text-base">{rollsNeeded} Rolls</span></p>
                  </>
                )}

                {activeCalc === "fence" && (
                  <>
                     <p className="text-gray-400">Fence Run Length: <span className="font-mono text-[#F7941D] font-bold text-base">{length} m</span></p>
                     <p className="text-gray-400">Fence Poles: <span className="font-mono text-white font-bold text-base">{postsNeeded} Poles</span></p>
                     <p className="text-gray-300 mt-2">Wire Mesh Rolls (30m): {meshRollsNeeded}</p>
                  </>
                )}

                {activeCalc === "watertank" && (
                  <>
                     <p className="text-gray-400">Recommended Reserve (7 days): <span className="font-mono text-[#F7941D] font-bold text-base">{recommendedTankSize} Liters</span></p>
                     <p className="text-gray-400">Standard Tank Size Needed: <span className="font-mono text-white font-bold text-base">{actualTankSize}L Tank</span></p>
                  </>
                )}

                {activeCalc === "electricalload" && (
                  <>
                     <p className="text-gray-400">Estimated Total Load: <span className="font-mono text-[#F7941D] font-bold text-base">{estKW.toFixed(1)} kW</span></p>
                     <p className="text-gray-300 mt-2">Recommend a <strong>{estKW > 10 ? 'Large (3-phase compatible)' : 'Standard'} Distribution Board</strong></p>
                  </>
                )}

                {activeCalc === "lighting" && (
                  <>
                     <p className="text-gray-400">Room Area: <span className="font-mono text-[#F7941D] font-bold text-base">{area} m²</span></p>
                     <p className="text-gray-400">Total Lumens Required: <span className="font-mono text-[#F7941D] font-bold text-base">{lumensRequired} lm</span></p>
                     <p className="text-gray-400">Downlights (9W/800lm): <span className="font-mono text-white font-bold text-base">{downlightsNeeded} Lights</span></p>
                  </>
                )}

                {activeCalc === "pipe" && (
                  <>
                     <p className="text-gray-400">Trench/Run Length: <span className="font-mono text-[#F7941D] font-bold text-base">{length} m</span></p>
                     <p className="text-gray-400">PVC Pipes (6m lengths): <span className="font-mono text-white font-bold text-base">{pipeLengths} Pipes</span></p>
                  </>
                )}

                {activeCalc === "gardensoil" && (
                  <>
                     <p className="text-gray-400">Bed Volume: <span className="font-mono text-[#F7941D] font-bold text-base">{volume} m³</span></p>
                     <p className="text-gray-400">Compost/Soil Bags (30L): <span className="font-mono text-white font-bold text-base">{soilBags} Bags</span></p>
                  </>
                )}

                {activeCalc === "decking" && (
                  <>
                     <p className="text-gray-400">Deck Area (incl waste): <span className="font-mono text-[#F7941D] font-bold text-base">{areaWithWastage.toFixed(2)} m²</span></p>
                     <p className="text-gray-400">Timber Planks (3m): <span className="font-mono text-white font-bold text-base">{deckingBoards} Planks</span></p>
                     <p className="text-gray-300 mt-2">Decking Screws: {deckScrews} Screws</p>
                  </>
                )}

              </div>

              {/* CTA Integration Action button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const handlers: Record<CalcType, () => void> = {
                      concrete: handleAddConcrete,
                      paint: handleAddPaint,
                      tile: handleAddTiles,
                      brick: handleAddBricks,
                      roofing: handleAddRoofing,
                      flooring: handleAddFlooring,
                      wallpaper: handleAddWallpaper,
                      fence: handleAddFence,
                      watertank: handleAddTank,
                      electricalload: handleAddElec,
                      lighting: handleAddLight,
                      pipe: handleAddPipe,
                      gardensoil: handleAddSoil,
                      decking: handleAddDecking
                    };
                    handlers[activeCalc]();
                  }}
                  className="w-full bg-[#F7941D] hover:bg-[#e08412] text-white py-2.5 px-4 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow transition-all active:scale-95 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                  <span>Add Output to Quotes & Cart</span>
                </button>

                {addedItemName && (
                  <div className="mt-3 p-2 bg-[#4CAF50]/15 border border-[#4CAF50]/35 text-[#4CAF50] text-[11px] font-bold text-center rounded animate-pulse">
                    ✓ Added {addedItemName} to Cart successfully!
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

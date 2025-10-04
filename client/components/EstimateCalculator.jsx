// http://localhost:5000/api/requirements/submit

import { useState } from 'react';
import { Calculator, Home, Palette, Lightbulb, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';
import { Button } from './ui/button.jsx';
import { Input } from './ui/input.jsx';
import { Label } from './ui/label.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select.jsx';
import { Checkbox } from './ui/checkbox.jsx';

export default function EstimateCalculator() {
  const [formData, setFormData] = useState({
    roomType: '',
    squareFootage: '',
    designStyle: '',
    budget: '',
    services: []
  });
  
  const [estimate, setEstimate] = useState(null);
  const [showEstimate, setShowEstimate] = useState(false);

  const roomTypes = [
    { value: 'living-room', label: 'Living Room', baseRate: 150 },
    { value: 'bedroom', label: 'Bedroom', baseRate: 120 },
    { value: 'kitchen', label: 'Kitchen', baseRate: 200 },
    { value: 'dining-room', label: 'Dining Room', baseRate: 130 },
    { value: 'home-office', label: 'Home Office', baseRate: 140 },
    { value: 'bathroom', label: 'Bathroom', baseRate: 180 },
    { value: 'entire-home', label: 'Entire Home', baseRate: 125 }
  ];

  const designStyles = [
    { value: 'modern', label: 'Modern', multiplier: 1.2 },
    { value: 'contemporary', label: 'Contemporary', multiplier: 1.1 },
    { value: 'traditional', label: 'Traditional', multiplier: 1.0 },
    { value: 'minimalist', label: 'Minimalist', multiplier: 1.15 },
    { value: 'luxury', label: 'Luxury', multiplier: 1.5 },
    { value: 'industrial', label: 'Industrial', multiplier: 1.1 }
  ];

  const additionalServices = [
    { id: 'furniture', label: 'Furniture Selection', cost: 500 },
    { id: 'lighting', label: 'Lighting Design', cost: 300 },
    { id: 'color-consultation', label: 'Color Consultation', cost: 200 },
    { id: '3d-rendering', label: '3D Rendering', cost: 400 },
    { id: 'project-management', label: 'Project Management', cost: 600 }
  ];

  const handleServiceChange = (serviceId, checked) => {
    setFormData(prev => ({
      ...prev,
      services: checked
        ? [...prev.services, serviceId]
        : prev.services.filter(s => s !== serviceId)
    }));
  };

  const calculateEstimate = () => {
    if (!formData.roomType || !formData.squareFootage || !formData.designStyle) {
      return;
    }

    const roomType = roomTypes.find(r => r.value === formData.roomType);
    const designStyle = designStyles.find(s => s.value === formData.designStyle);
    const sqft = parseInt(formData.squareFootage);

    if (!roomType || !designStyle || isNaN(sqft)) return;

    let baseEstimate = roomType.baseRate * sqft * designStyle.multiplier;
    
    // Add additional services
    const servicesTotal = formData.services.reduce((total, serviceId) => {
      const service = additionalServices.find(s => s.id === serviceId);
      return total + (service?.cost || 0);
    }, 0);

    const totalEstimate = baseEstimate + servicesTotal;
    setEstimate(Math.round(totalEstimate));
    setShowEstimate(true);
  };

  return (
    <section id="estimate" className="py-20 bg-gradient-to-br from-secondary/10 to-accent/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
            <Calculator className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-4xl mb-4">Calculate Your Project Estimate</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get an instant estimate for your interior design project. Our calculator provides a baseline cost based on your requirements.
          </p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Project Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Room Type */}
              <div className="space-y-2">
                <Label>Room Type</Label>
                <Select
                  value={formData.roomType}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, roomType: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select room type" />
                  </SelectTrigger>
                  <SelectContent>
                    {roomTypes.map((room) => (
                      <SelectItem key={room.value} value={room.value}>
                        {room.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Square Footage */}
              <div className="space-y-2">
                <Label>Square Footage</Label>
                <Input
                  type="number"
                  placeholder="Enter square footage"
                  value={formData.squareFootage}
                  onChange={(e) => setFormData(prev => ({ ...prev, squareFootage: e.target.value }))}
                />
              </div>

              {/* Design Style */}
              <div className="space-y-2">
                <Label>Design Style</Label>
                <Select
                  value={formData.designStyle}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, designStyle: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select design style" />
                  </SelectTrigger>
                  <SelectContent>
                    {designStyles.map((style) => (
                      <SelectItem key={style.value} value={style.value}>
                        {style.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Budget Range */}
              <div className="space-y-2">
                <Label>Budget Range (Optional)</Label>
                <Select
                  value={formData.budget}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, budget: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select budget range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="under-50k">Under ₹50,000</SelectItem>
                    <SelectItem value="50k-100k">₹50,000 - ₹1,00,000</SelectItem>
                    <SelectItem value="100k-200k">₹1,00,000 - ₹2,00,000</SelectItem>
                    <SelectItem value="200k-500k">₹2,00,000 - ₹5,00,000</SelectItem>
                    <SelectItem value="500k-plus">₹5,00,000+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Additional Services */}
            <div className="space-y-4">
              <Label className="text-lg">Additional Services</Label>
              <div className="grid md:grid-cols-2 gap-4">
                {additionalServices.map((service) => (
                  <div key={service.id} className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors">
                    <Checkbox
                      id={service.id}
                      checked={formData.services.includes(service.id)}
                      onChange={(e) => handleServiceChange(service.id, e.target.checked)}
                    />
                    <div className="flex-1">
                      <Label htmlFor={service.id} className="cursor-pointer">
                        {service.label}
                      </Label>
                      <div className="text-sm text-muted-foreground">₹{service.cost.toLocaleString()}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Calculate Button */}
            <div className="text-center pt-6">
              <Button
                size="lg"
                onClick={calculateEstimate}
                className="px-12 py-6 text-lg"
                disabled={!formData.roomType || !formData.squareFootage || !formData.designStyle}
              >
                Calculate Estimate
              </Button>
            </div>

            {/* Estimate Result */}
            {showEstimate && estimate && (
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6 text-center">
                  <CheckCircle className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-2xl mb-2">Your Estimated Cost</h3>
                  <div className="text-4xl text-primary mb-4">₹{estimate.toLocaleString()}</div>
                  <p className="text-muted-foreground mb-6">
                    This is a baseline estimate. Final costs may vary based on specific requirements, materials, and project complexity.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button>Schedule Consultation</Button>
                    <Button variant="outline">Download Estimate</Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
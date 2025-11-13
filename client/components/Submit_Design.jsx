import { useState, useEffect } from 'react';
import { Upload, X, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { motion } from 'framer-motion';
import AdminNavigation from './Admin_Navigation';

const categories = [
  {
    name: 'Living Room',
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013',
    description: 'Modern living room designs',
  },
  {
    name: 'Bedroom',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0',
    description: 'Cozy bedroom interiors',
  },
  {
    name: 'Kitchen',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
    description: 'Stylish and functional kitchen layouts',
  },
  {
    name: 'Bathroom',
    image: 'https://images.unsplash.com/photo-1598300059973-1dff7b10c3e5',
    description: 'Modern and clean bathroom designs',
  },
  {
    name: 'Office',
    image: 'https://images.unsplash.com/photo-1603791440384-56cd371ee9a7',
    description: 'Ergonomic and productive office spaces',
  },
  {
    name: 'Outdoor',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6',
    description: 'Beautiful outdoor and garden setups',
  },
  {
    name: 'Kids Room',
    image: 'https://images.unsplash.com/photo-1600585154340-1b2a2f6de5f0',
    description: 'Fun and colorful kids room designs',
  },
  {
    name: 'Dining Room',
    image: 'https://images.unsplash.com/photo-1598300059973-8b2eaf12b5a9',
    description: 'Elegant dining room setups',
  },
];

export default function SubmitDesign() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    designname: '',
    description: '',
    category: '',
  });

  useEffect(() => {
    const adminData = JSON.parse(localStorage.getItem('admin'));
    if (adminData) {
      setFormData(prev => ({
        ...prev,
        username: adminData.username || '',
        email: adminData.email || '',
      }));
    }
  }, []);

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = e => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const formDataToSend = new FormData();
      Object.keys(formData).forEach(key => {
        formDataToSend.append(key, formData[key]);
      });
      formDataToSend.append('image', image);

      const response = await fetch('http://localhost:5000/api/designs/submit', {
        method: 'POST',
        body: formDataToSend,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      setSuccess(true);
      setFormData({
        username: formData.username,
        email: formData.email,
        designname: '',
        description: '',
        category: '',
      });
      setImage(null);
      setPreview(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 bg-background">
      <AdminNavigation />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-4">Submit Your Design</h2>
        </motion.div>

        <motion.div
          className="bg-card rounded-lg shadow-lg p-6 md:p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {success ? (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-2">
                Design Submitted Successfully!
              </h3>
              <p className="text-muted-foreground mb-6">
                Thank you for sharing your design with us.
              </p>
              <Button onClick={() => setSuccess(false)}>Submit Another Design</Button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Username</label>
                  <Input
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    required
                    readOnly
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    readOnly
                    className="bg-gray-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Design Name</label>
                <Input
                  name="designname"
                  value={formData.designname}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full rounded-md border border-input bg-background px-3 py-2"
                  required
                >
                  <option value="">Select a category</option>
                  {categories.map(category => (
                    <option key={category.name} value={category.name}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <Textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Upload Image</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed border-border rounded-md">
                  <div className="space-y-1 text-center">
                    {preview ? (
                      <div className="relative">
                        <img
                          src={preview}
                          alt="Preview"
                          className="mx-auto h-64 w-auto rounded-md"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setImage(null);
                            setPreview(null);
                          }}
                          className="absolute top-0 right-0 p-1 bg-background rounded-full shadow-lg"
                        >
                          <X className="w-5 h-5 text-muted-foreground" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center">
                        <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                        <div className="flex text-sm text-muted-foreground">
                          <label
                            htmlFor="file-upload"
                            className="relative cursor-pointer rounded-md font-medium text-primary hover:text-primary/80"
                          >
                            <span>Upload a file</span>
                            <input
                              id="file-upload"
                              name="file-upload"
                              type="file"
                              accept="image/*"
                              onChange={handleImageChange}
                              className="sr-only"
                              required
                            />
                          </label>
                          <p className="pl-1">or drag and drop</p>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          PNG, JPG, GIF up to 5MB
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {error && (
                <div className="text-red-500 text-sm p-3 bg-red-50 rounded-md">
                  {error}
                </div>
              )}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Submitting...' : 'Submit Design'}
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

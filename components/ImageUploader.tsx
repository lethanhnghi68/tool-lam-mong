
import React, { useState, useRef, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import { UploadIcon, CheckIcon, XMarkIcon } from './icons';
import { getCroppedImg } from '../utils/fileUtils';

interface ImageUploaderProps {
  label: string;
  onFileSelect: (file: File) => void;
  texts: any;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ label, onFileSelect, texts }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Crop state
  const [tempImageSrc, setTempImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.addEventListener('load', () => {
        setTempImageSrc(reader.result as string);
        setZoom(1);
        setCrop({ x: 0, y: 0 });
      });
      reader.readAsDataURL(file);
    }
  };

  const onCropComplete = useCallback((croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleSaveCrop = async () => {
    if (tempImageSrc && croppedAreaPixels) {
      try {
        const croppedImage = await getCroppedImg(tempImageSrc, croppedAreaPixels);
        
        // Create preview
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview(reader.result as string);
        };
        reader.readAsDataURL(croppedImage);
        
        onFileSelect(croppedImage);
        setTempImageSrc(null); // Close modal
      } catch (e) {
        console.error(e);
      }
    }
  };

  const handleCancelCrop = () => {
    setTempImageSrc(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div>
      <label className="block text-sm font-medium text-accent/80 mb-2 text-center">{label}</label>
      <div
        onClick={handleClick}
        className="mt-1 flex justify-center items-center px-6 pt-5 pb-6 border-2 border-accent/20 border-dashed rounded-md cursor-pointer hover:border-highlight transition-colors duration-300 h-48 bg-secondary/50 relative overflow-hidden"
      >
        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
        {preview ? (
          <img src={preview} alt="Preview" className="h-full w-full object-cover rounded-md" />
        ) : (
          <div className="space-y-1 text-center">
            <UploadIcon className="mx-auto h-12 w-12 text-gray-500" />
            <p className="text-sm text-gray-500">
              <span className="font-semibold text-highlight">{texts.upload_prompt}</span>
            </p>
          </div>
        )}
      </div>

      {/* Crop Modal */}
      {tempImageSrc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-card-bg w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl border border-highlight/20 flex flex-col max-h-[90vh]">
            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-secondary">
              <h3 className="text-lg font-headline text-highlight">{texts.crop.title}</h3>
              <button onClick={handleCancelCrop} className="text-gray-400 hover:text-white">
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>
            
            <div className="relative w-full h-[50vh] bg-black">
              <Cropper
                image={tempImageSrc}
                crop={crop}
                zoom={zoom}
                aspect={undefined} // Free crop
                onCropChange={setCrop}
                onCropComplete={onCropComplete}
                onZoomChange={setZoom}
              />
            </div>

            <div className="p-6 bg-secondary space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-sm text-accent/80 w-16">{texts.crop.zoom}</span>
                <input
                  type="range"
                  value={zoom}
                  min={1}
                  max={3}
                  step={0.1}
                  aria-labelledby="Zoom"
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-highlight"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={handleCancelCrop}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-accent hover:bg-white/10 transition-colors"
                >
                  {texts.crop.cancel}
                </button>
                <button
                  onClick={handleSaveCrop}
                  className="px-6 py-2 rounded-lg text-sm font-bold bg-highlight text-secondary hover:bg-primary transition-all flex items-center gap-2"
                >
                  <CheckIcon className="w-5 h-5" />
                  {texts.crop.apply}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;

import Cropper, { type Area } from 'react-easy-crop';
import { Slider, Box } from '@mui/material';
import { useState } from 'react';

import { NewColors } from '/src/globalStyles/colors';

type Props = {
  onCropChange: (area: Area) => void;
  image: string;
};

export const CropImageSection = ({ onCropChange, image }: Props) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);

  return (
    <Box sx={{ flexDirection: 'column', display: 'flex' }}>
      <Cropper
        onCropComplete={(_croppedArea, croppedAreaPixels) => onCropChange(croppedAreaPixels)}
        cropSize={{ height: 200, width: 200 }}
        onCropChange={setCrop}
        onZoomChange={setZoom}
        objectFit="cover"
        showGrid={false}
        zoomSpeed={0.2}
        image={image}
        minZoom={1}
        maxZoom={5}
        crop={crop}
        zoom={zoom}
        aspect={1}
      />
      <Slider
        sx={{
          '& .MuiSlider-thumb': {
            '&:focus, &:hover, &.Mui-active, &.Mui-focusVisible': {
              boxShadow: 'inherit',
            },
            backgroundColor: NewColors().primary,
            border: '2px solid currentColor',
            height: 12,
            width: 12,
          },
          position: 'absolute',
          bottom: '-46px',
          height: 4,
          mb: '0px',
        }}
        onChange={(e, zoom) => setZoom(zoom)}
        valueLabelDisplay="off"
        size="medium"
        value={zoom}
        step={0.1}
        min={1}
        max={5}
      />
    </Box>
  );
};

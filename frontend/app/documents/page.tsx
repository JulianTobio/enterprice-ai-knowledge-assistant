'use client'

import DriveFolderUploadIcon from '@mui/icons-material/DriveFolderUpload';
import { Box, Button, Chip, Divider, LinearProgress, Stack, styled, Typography } from "@mui/material";
import { loadDocuments, uploadDocument } from './actions';
import { useEffect, useState } from 'react';
import { IRagDocument } from '@/interfaces/IRagDocument';
import Image from 'next/image';
import { Refresh } from '@mui/icons-material';

export default function Documents() {

  const [ documents, setDocuemtns ] = useState<IRagDocument []>([]);
  const [ loading, setLoading ] = useState<boolean>(true);
  
  useEffect(() => {
    (async () => {
      const docs = await loadDocuments();
      setDocuemtns(docs);
      setLoading(false);
    })();
  }, []);

  const VisuallyHiddenInput = styled('input')({
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
  });

  const refresh = async () => {
    setLoading(true);
    const docs = await loadDocuments();
    setDocuemtns(docs);
    setLoading(false);
  }

  const handleFileUpload = async (files: FileList | null) => {
    if (files && files.length > 0) {
      setLoading(true);
      const newDocument = await uploadDocument(files);
      setDocuemtns([...documents, newDocument]);
      setLoading(false);
    }
  }

  return (
    <Box sx={{ mt: 1.5, ml: 0.5, mr: 0.5 }}>
      
      <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', backgroundColor: 'primary.light', padding: 1, borderRadius: '5px 5px 0 0' }}>
        <Typography sx={{ color: 'primary.contrastText' }} variant="h6">Documentos</Typography>
        <Button
          variant="contained"
          sx={{ minWidth: '3rem', marginLeft: 'auto', padding: '8px', '& > span': { margin: 0 } }}
          size='medium'
          onClick={refresh}
          startIcon={ <Refresh  /> } />
        <Button
          component="label"
          role={undefined}
          variant="contained"
          startIcon={ <DriveFolderUploadIcon  /> }
          sx={{ minWidth: '3rem', ml: 1, padding: '8px', '& > span': { margin: 0 } }}
          size='medium'
        >
          <VisuallyHiddenInput
            type="file"
            onChange={(event) => handleFileUpload(event.target.files)}
          />
        </Button>
      </Box>

      { loading ? 
      
        <LinearProgress sx={{ marginTop: 0.5 }} aria-label="Loading…" />

        :

        <Box sx={{ width: '100%', marginTop: 1 }}/>
      
      }

      <Stack
          divider={<Divider flexItem />}
          spacing={1}
          >

          {documents.map((document, idx) => (
            
            <Box key={`document-${idx}`} sx={{ display: 'flex', alignItems: 'center', padding: 1}}>

              <Image src={'/pdf-svgrepo-com.svg'} alt='file-type' width={32} height={32} />

              <Typography sx={{ ml: 1 }} variant="subtitle1">{document.file_name}</Typography>

              <Box sx={{ marginLeft: 'auto' }}>

                { document.status === 'UPLOADED' && <Chip label="Cargado" color="primary" variant="outlined" /> }

                { document.status === 'PROCESSED' && <Chip label="Procesado" color="success" /> }

                { document.status === 'PROCESSING' && <Chip label="Procesando" color="info" variant="outlined" /> }

                { document.status === 'ERROR' && <Chip label="Error" color="error" /> }
              
              </Box>


            </Box>

          ))}
          
        </Stack>

    </Box>
  )
}
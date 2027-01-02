import { Box, Grid, Stack, Typography, useMediaQuery } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { projects } from "../../data/projects";
import { ASSET_ROUTE, HOME_GRID_GAP, HOME_GRID_ITEM_GAP, PROJECT_DESCRIPTION_MARGIN, PROJECT_GRID_ITEM_GAP, PROJECT_GRID_ITEM_GAP_MOBILE } from "../../styles/constants";
import theme from "../../styles/theme";

export const Component = () => {
    const { slug } = useParams();
    const project = projects.find((project) => project.id === slug);
    const navigate = useNavigate();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    if (!project) {
        navigate("/");
        return null;
    }

    return (<Box>
        <Box 
            component="img" 
            src={ASSET_ROUTE + project.id + "/" + (project.banner || project.hero)} 
            alt={project.title} 
            width="100%" 
            sx={{borderRadius: "10px"}}
        />

        <Box sx={{margin:PROJECT_DESCRIPTION_MARGIN}}>
            <Typography variant="bi" >
                {project.description}
            </Typography>
        </Box>


        <Grid container spacing={HOME_GRID_GAP} sx={{marginBottom: HOME_GRID_ITEM_GAP}}>
            {project.gallery.map(row => (
                row.map((item, index) => (
                    <Grid key={index} size={12/row.length} sx={{ display: "flex" }}>
                        <Box 
                            component="img" 
                            src={ASSET_ROUTE + project.id + "/" + item.src} 
                            alt={project.title} 
                            width="100%" 
                            sx={{borderRadius: "10px"}}
                        />
                    </Grid>
                ))
            ))}
        </Grid>

        <Stack spacing={isMobile ? PROJECT_GRID_ITEM_GAP_MOBILE : PROJECT_GRID_ITEM_GAP} direction={isMobile ? "column" : "row"}>
            <Stack sx={{ width: (isMobile ? "100%" : "60%") }}>
                {project.brief && (<Box sx={{marginBottom: isMobile ? "16pt" : "32pt"}}>
                    <Typography variant="h1">Brief</Typography>
                    <Typography variant="body1">{project.brief}</Typography>
                </Box>
                )}
                <Box>
                    <Typography variant="h1">{project.brief ? "Response" : "About"}</Typography>
                    <Typography variant="body1">{project.response}</Typography>
                </Box>
            </Stack>
            <Stack sx={{ width: (isMobile ? "100%" : "40%") }}>
                {project.services.length > 0 && (<>
                    <Typography variant="h1">Services</Typography>
                    <Typography variant="body1">{project.services.map(service => <>{service}<br /><br /></>)}</Typography>
                </>
                )}
            </Stack>
        </Stack>
    </Box>
    )
}

export default Component
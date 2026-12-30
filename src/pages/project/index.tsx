import { Box, Grid, Stack, Typography, useMediaQuery } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import type { Project } from "../../data/projects";
import data from '../../data/projects.json';
import { ASSET_ROUTE, HOME_GRID_GAP, HOME_GRID_ITEM_GAP } from "../../styles/constants";
import theme from "../../styles/theme";

export const Component = () => {
    const { slug } = useParams();
    const project = (data as Project[]).find((project: Project) => project.id === slug);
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

        <Typography variant="bi">
            {project.description}
        </Typography>

        <Grid container spacing={HOME_GRID_GAP} >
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

        <Stack spacing={HOME_GRID_ITEM_GAP} direction={isMobile ? "column" : "row"}>
            <Stack sx={{ width: (isMobile ? "100%" : "50%") }}>
                {project.brief && (<>
                    <Typography variant="h1">Brief</Typography>
                    <Typography variant="body1">{project.brief}</Typography>
                </>
                )}
                <Typography variant="h1">{project.brief ? "Response" : "About"}</Typography>
                <Typography variant="body1">{project.response}</Typography>
            </Stack>
            <Stack sx={{ width: (isMobile ? "100%" : "50%") }}>
                {project.services.length > 0 && (<>
                    <Typography variant="h1">Services</Typography>
                    <Typography variant="body1">{project.services.join(", ")}</Typography>
                </>
                )}
            </Stack>
        </Stack>
    </Box>
    )
}

export default Component
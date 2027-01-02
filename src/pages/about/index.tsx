import { Box, Link, Stack, Typography, useMediaQuery } from "@mui/material";
import theme from "../../styles/theme";
import { ABOUT_SECTION_GAP, ABOUT_SECTION_GAP_MOBILE, ABOUT_SECTION_GAP_TABLET } from "../../styles/constants";

export const Component = () => {
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const isTablet = useMediaQuery(theme.breakpoints.up('md')) && useMediaQuery(theme.breakpoints.down('lg'));

    return (<>
        <Stack 
            direction={isMobile ? "column" : "row"} 
            spacing={isMobile ? ABOUT_SECTION_GAP_MOBILE : isTablet ? ABOUT_SECTION_GAP_TABLET : ABOUT_SECTION_GAP}
        >
            <Box sx={!isMobile ? {maxWidth: "50%"} : {}}>
                <Typography variant="h1">About Me.</Typography>
                <Typography variant="body1">
                    I’m a graphic designer who specialises in publication, branding, and photography. My design focus is on inclusivity and accessibility by focusing his work through the lens of research into colour visibility and typographic systems through a humanist approach.
                </Typography>
                <Typography variant="body1">
                    Jeremiah’s work is typographically and photographically focused. I believe that language is the strongest tool we have as designers, not just as a way to communicate ideas and information, but to communicate tone and personality through expression. Letters are so much more than written text; they’re living, breathing forms of communication.
                </Typography>    
                <Typography variant="body1">
                    A photograph is an incredible tool that encapsulates the way someone is feeling in the moment and can push those emotions towards others, creating work that feels dynamic and alive. My approach to portrait photography challenges the traditional boundaries of commercial photography by engaging in work that exists outside the status quo through surrealism.
                </Typography> 
            </Box>
            <Box>
                <Typography variant="h1">Contact.</Typography>
                <Typography variant="body1">
                    Have a project in mind?<br />
                    Reach out through my email or socials to get in touch.
                </Typography>

                 <Typography variant="body1">
                    <Link 
                        component="a"
                        target="_blank" href={"mailto:jsteendesign@gmail.com"} 
                        sx={{ textDecoration: 'none', color: 'inherit' }}
                    >
                        <strong>Email:</strong><br />
                        jsteendesign@gmail.com
                    </Link>  
                 </Typography>

                 <Typography variant="body1">
                    <Link 
                        component="a"
                        target="_blank" href={"https://www.instagram.com/jsteen_designs"}
                        sx={{ textDecoration: 'none', color: 'inherit' }}
                    >
                        <strong>Instagram:</strong><br />
                        jsteen_designs
                    </Link> 
                 </Typography>
            </Box>
        </Stack>
    </>
    )
}

export default Component
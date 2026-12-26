# Scanning my apartment with an iPhone and Rhino

> One evening, an iPhone with LiDAR and the iRhino app turned our apartment into a dimensioned 3D model, good enough to talk about furniture.

- HTML page: https://antoineboucher.info/CV/blog/posts/rhino-lidar-apartment-scan/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/posts/rhino-lidar-apartment-scan/index.md
- Published: 2024-01-02
- Updated: 2026-12-25
- Tags: LiDAR, Rhino, IOS, 3D Scanning, Architecture
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



In January 2024 we were trying to decide how to arrange our apartment, and distances are hard to judge by eye. So I walked through it with an iPhone and let the LiDAR sensor, which times how long light takes to come back, do the measuring. By the end of the evening we had a 3D model of the whole place on the phone, with dimensions, and a red circle around one doorway.

![3D model of an apartment in iRhino, with white walls, approximate dimensions in metres and furniture shown as red, green and blue boxes](https://antoineboucher.info/CV/blog/posts/rhino-lidar-apartment-scan/images/irhino-room-model.jpg "The scan in iRhino. The coloured boxes are furniture the phone recognized.")

## Walls instead of a cloud of points

A 3D scan is often a lumpy mesh that somebody has to clean up. The [iRhino 3D](https://www.rhino3d.com/ios/) app does something more useful for this job. Its room scan relies on RoomPlan, Apple's software for the LiDAR sensor in recent iPhones and iPads, which looks for walls, doors, windows and furniture and draws them as simple shapes.

LiDAR works a bit like an echo, with light in place of sound. The sensor sends out invisible light and works out how far each spot is from the light that comes back. That gives distances, with no idea of what they belong to. RoomPlan combines them with the camera image and uses trained models to decide that this flat part is a wall and that block is a sofa.

You walk from room to room and the model fills in as you go. A sofa becomes a box of about the right size. The result is a normal Rhino file, with the wall lengths already written on it.

*Diagram: From the walk to a decision. The last question is the one that tells you whether the model is enough.*

## Walk through it

This is the scan itself, turned into a small 3D model for this page. Watch the rooms fill in, then drag the furniture around. A piece turns red when it no longer fits.

## One decimal is enough for a sofa

The app is candid about its precision. Every length has an "approximately" sign in front of it and one digit after the decimal: ≈5.0, ≈2.4, ≈0.8, in metres. A reading like that can be off by several centimetres from rounding alone.

That is plenty to know whether a table leaves room to walk around it, or which wall can take the long shelf. It is not enough to order a countertop or a door, and for those I would still take out a tape measure.

Take the ≈2.4 from the scan. The real length can be anything from 2.35 to 2.45 m. Say I want to centre a table 0.9 m wide in that space. On paper it leaves 75 cm on each side. With the rounding it is somewhere between 72.5 and 77.5 cm, and nobody walking past would notice. A countertop cut at exactly 2.4 m is another story: it could be 5 cm too long and never go in. And that counts only the rounding, not any error of the sensor itself.

The same reasoning says when to stand up and find the tape. Suppose a doorway reads ≈0.8. It is really between 0.75 and 0.85 m wide. Now try to bring three things through it:

| Width of the piece | Narrowest possible door, 0.75 m | Widest possible door, 0.85 m | What to do |
| --- | --- | --- | --- |
| 0.70 m | Passes | Passes | Trust the scan |
| 0.80 m | Stuck | Passes | Measure the door |
| 0.90 m | Stuck | Stuck | Trust the scan, and look for another piece |

Only the middle row needs a tape. The scan does its job by telling you which measurement is worth taking.

Try your own sofa. Change the piece and the reading, then take out the tape.

The doubt is always ten centimetres wide, whatever the size of the room. For a wall of five metres that is nothing, and for a door it can decide everything.

## Checking it against a drawn plan

I also had the apartment as a plan on my computer, with straight walls and a few pieces of furniture, so the scan had something to be compared with.

![Simple 3D view of the same apartment drawn as a plan, with orange wall tops and grey furniture](https://antoineboucher.info/CV/blog/posts/rhino-lidar-apartment-scan/images/apartment-3d-plan.png "The drawn version, on the computer.")

One doorway needed a comment. iRhino lets you draw on top of a view, so it got a red circle, the word "door" and a cross, right on the model.

![Close-up of the scanned model with a doorway circled in red and the handwritten note door X](https://antoineboucher.info/CV/blog/posts/rhino-lidar-apartment-scan/images/irhino-door-markup.jpg "A note on the model beats describing a corner from memory.")

I like this kind of model for what it leaves out. It has no textures and no detail, only the sizes and the gaps, and those were the things we were deciding. When I built a [skate rack](https://antoineboucher.info/CV/blog/posts/skate-rack-cad-to-object/) two years earlier, I drew the object and guessed the room around it. Now I would scan the room first.


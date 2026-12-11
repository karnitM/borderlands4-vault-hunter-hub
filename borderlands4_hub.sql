CREATE DATABASE  IF NOT EXISTS `borderlands4_hub` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `borderlands4_hub`;
-- MySQL dump 10.13  Distrib 8.0.43, for Win64 (x86_64)
--
-- Host: localhost    Database: borderlands4_hub
-- ------------------------------------------------------
-- Server version	8.0.43

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `builds`
--

DROP TABLE IF EXISTS `builds`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `builds` (
  `id` int NOT NULL AUTO_INCREMENT,
  `build_name` varchar(100) NOT NULL,
  `vault_hunter` varchar(50) NOT NULL,
  `main_weapon` varchar(100) NOT NULL,
  `description` text NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `user_id` int DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `builds`
--

LOCK TABLES `builds` WRITE;
/*!40000 ALTER TABLE `builds` DISABLE KEYS */;
INSERT INTO `builds` VALUES (1,'vex cat build updated','Vex','unkept harold','cat scratch','2026-11-13 12:10:18',NULL),(3,'my build updated','Amon','paperclip','testing my build','2026-11-22 12:51:02',1),(4,'gamble','C4SH','cards','the house always wins','2026-11-22 13:18:37',1),(6,'gamble','C4SH','dice','the house always wins','2026-11-28 16:16:19',3),(8,'delete','Vex','delete','de','2026-11-30 13:28:50',1);
/*!40000 ALTER TABLE `builds` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'user','user@email.com','$2b$12$vvPtM0BJJ3DIlAfKcwiVzefWjC0OLK9UXze1C.wc3rQ8s8fKvA8xm'),(3,'test','test@email.ie','$2b$12$9cvhbH0I8sxA/tenAfBh0OWJHYs8CiQKRG6CCh1.Ijvdnvzzbk.7K');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `weapons`
--

DROP TABLE IF EXISTS `weapons`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `weapons` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `manufacturer` varchar(100) DEFAULT NULL,
  `weapon_type` varchar(50) DEFAULT NULL,
  `rarity` varchar(50) DEFAULT NULL,
  `element` varchar(50) DEFAULT NULL,
  `source` varchar(255) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `red_text` varchar(255) DEFAULT NULL,
  `ability` text,
  `location` varchar(255) DEFAULT NULL,
  `damage` varchar(100) DEFAULT NULL,
  `accuracy` varchar(100) DEFAULT NULL,
  `handling` varchar(100) DEFAULT NULL,
  `reload_speed` varchar(100) DEFAULT NULL,
  `fire_rate` varchar(100) DEFAULT NULL,
  `magazine` varchar(100) DEFAULT NULL,
  `variants` text,
  `parts` text,
  `farming` text,
  `notes` text,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `weapons`
--

LOCK TABLES `weapons` WRITE;
/*!40000 ALTER TABLE `weapons` DISABLE KEYS */;
INSERT INTO `weapons` VALUES (1,'Paperclip','Tediore','Pistol','Epic','Kinetic','Quest Reward','Images/paperclip.avif',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL),(2,'Zipper','Daedalus','Pistol','Legendary','Kinetic','Leader Willem','Images/zipper.avif','Who\'s the shot caller now?','Prison Rules: Gain 75% bonus critical damage and damage when attacking enemies from behind.','Dedicated drop source in the base game.',NULL,NULL,NULL,NULL,NULL,NULL,'Kinetic element',NULL,'Farm Leader Willem for the dedicated drop.','Legendary Daedalus pistol;Base game weapon'),(3,'Bonnie and Clyde','Jakobs','Assault Rifle','Legendary','Kinetic','Directive-0','Images/bonnie-and-clyde.avif','From a schoolboy to a rattlesnake.','Pair of Thieves: Killing an enemy refills the magazine and grants 150% bonus damage to the weapon\'s other firing mode.','Terminus District',NULL,NULL,NULL,NULL,NULL,NULL,'Kinetic element',NULL,'Farm Directive-0 in Terminus District for the dedicated drop.','Legendary Jakobs assault rifle;Base game weapon'),(5,'Hellwalker','Jakobs','Shotgun','Legendary','Fire','Meathead Riders','Images/hellwalker-bl4.avif','A piece of the moon hung in the sky like a polished bone.','Soothslayer: Shoots in a pentagram pattern, plays a guitar riff and reloads extremely quickly.','Cuspid Climb',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'Farm the Meathead Riders.','Base game weapon;Always Fire element'),(6,'Kaoson','Vladof','SMG','Legendary','Kinetic, Fire, Shock, Cryo','Primordial Guardian Origo','Images/kaoson-bl4.avif','Twice the power!','Fires pairs of sticky rockets that detonate when reloading or switching weapons. Additional rockets increase damage.','Vault of Origo',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'Farm Primordial Guardian Origo.','Base game weapon;Torgue and Atlas licensed parts'),(7,'Katagawa\'s Revenge','Maliwan','Sniper Rifle','Legendary','Fire, Shock','Driller Hole','Images/katagawas-revenge-bl4.avif','You might hurt someone, and that\'s MY @#%in\' job.','Shots spawn elemental orbs. Shock orbs chain lightning while Fire orbs fall and explode.','Tonnage Peel',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'Farm Driller Hole.','Base game weapon;Fire and Shock firing modes'),(8,'Reminisce','Maliwan','Shotgun','Legendary','Fire, Shock, Corrosive, Cryo, Radiation','Captain Willis','Images/reminisce-bl4.avif','What goes around...','Remnant: Returning projectiles replenish ammunition instead of using a conventional reload.','The Maelstrom',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'Farm Captain Willis.','Vault of the Damned DLC'),(17,'Shardenfreude','Daedalus','Assault Rifle','Legendary','Cryo','Jr. Manager Warrant Baggett','Images/shardenfreude-bl4.avif','For those hiding in Glass Houses.','Bullets attach to targets. Switching firing modes launches the attached projectiles, which explode on impact.','Vinechoked Canopy',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'Farm Jr. Manager Warrant Baggett.','The Last Resort DLC'),(18,'Lockjaw','Torgue','Assault Rifle','Legendary','Kinetic, Fire, Shock, Corrosive, Cryo, Radiation','Thol the Invincible','Images/lockjaw-bl4.avif','Round the horn.','Projectiles can bounce between up to four nearby enemies after hitting a target.','Lair of the Subjugator',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'Defeat Thol the Invincible.','Base game weapon;Raid boss reward'),(19,'Chuck','Tediore','Assault Rifle','Legendary','Kinetic','Hank the Welder / Fractis','Images/chuck-bl4.avif','What a tosser.','Reload throws the weapon with its full Tediore bonus without consuming the remaining magazine ammunition.','Idolator\'s Noose / Grindstone of the Worthy',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'Farm Hank the Welder or Fractis.','Base game weapon'),(20,'G.M.R.','Order','Assault Rifle','Legendary','Kinetic','Driller Hole','Images/gmr-bl4.avif','O, inheritor of grace!','Big Name Hunter: Aiming increases damage and ammunition consumption but reduces fire rate.','Tonnage Peel',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'Farm Driller Hole.','Base game weapon'),(21,'Darkbeast','Daedalus','SMG','Legendary','Corrosive','Voraxis','Images/darkbeast-bl4.avif','K, awesome!','Fires two piercing corrosive bullets with a 20% chance of causing an explosion on impact.','Coastal Bonescape',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'Farm Voraxis.','Base game weapon;Always Corrosive'),(22,'Onslaught','Vladof','SMG','Legendary','Fire, Shock, Corrosive, Cryo, Radiation','Idolator Sol','Images/onslaught-bl4.avif','Are ya spinning, son?','Fires spiralling projectiles with a chance to deal additional damage without consuming ammunition. Continuous firing increases fire rate.','Fortress Indomita',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'Farm Idolator Sol.','Base game weapon'),(23,'Asher\'s Rise','Maliwan','Sniper Rifle','Legendary','Fire, Shock, Corrosive, Radiation','The Oppressor','Images/ashers-rise-bl4.avif','How can we possibly have the slightest idea what to expect?','Fires elemental splash damage projectiles. Critical hits apply a status effect instead of increased critical damage.','Dissected Plateau',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'Farm The Oppressor.','Base game weapon'),(24,'Vamoose','Ripper','Sniper Rifle','Legendary','Kinetic, Fire, Shock, Corrosive, Cryo, Radiation','Shadowpelt','Images/vamoose-bl4.avif','Faster than a knife fight in a phone booth.','Charges for 0.6 seconds before releasing a burst of up to ten high-speed bullets.','Cuspid Climb',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'Farm Shadowpelt.','Base game weapon');
/*!40000 ALTER TABLE `weapons` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-11 11:55:03
